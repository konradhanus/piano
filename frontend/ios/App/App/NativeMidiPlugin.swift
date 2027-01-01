import Foundation
import AVFoundation
import CoreMIDI
import Capacitor

/// Native iOS USB & Bluetooth MIDI Plugin backed by Apple CoreMIDI + AVAudioSession playback override.
///
/// - Forces `AVAudioSession` category `.playback` on load so iPhone's hardware Silent Switch
///   never mutes Web Audio piano synthesis during practice.
/// - Streams incoming MIDI 1.0 channel voice messages (Note On/Off, CC64 Sustain) AND full
///   SysEx (`F0 ... F7`) frames to `nativeMidiBridge.js`.
/// - Transmits outgoing Note / CC / Program Change AND arbitrary Casio SysEx frames via CoreMIDI.
@objc(NativeMidiPlugin)
public class NativeMidiPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "NativeMidiPlugin"
    public let jsName = "NativeMidi"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "connect", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "listDevices", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "sendBytes", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "disconnect", returnType: CAPPluginReturnPromise)
    ]

    private var midiClient: MIDIClientRef = 0
    private var inputPort: MIDIPortRef = 0
    private var outputPort: MIDIPortRef = 0
    private var connectedSources: [String: MIDIEndpointRef] = [:]
    private var destinationEndpoints: [String: MIDIEndpointRef] = [:]

    // Thread-safe SysEx7 reassembly buffer for incoming CoreMIDI UMP Type 0x3 packets
    private let midiQueue = DispatchQueue(label: "com.hanuscommercialarts.klawisz.midi")
    private var sysexBuffers: [String: [UInt8]] = [:]

    override public func load() {
        configureAudioSession()
    }

    deinit {
        teardownCoreMidi()
    }

    private func configureAudioSession() {
        let session = AVAudioSession.sharedInstance()
        do {
            try session.setCategory(.playback, mode: .default, options: [.mixWithOthers])
            try session.setActive(true)
        } catch {
            // Non-fatal
        }
    }

    @objc public func connect(_ call: CAPPluginCall) {
        configureAudioSession()

        midiQueue.async { [weak self] in
            guard let self = self else { return }

            if self.midiClient == 0 {
                let clientStatus = MIDIClientCreateWithBlock("KlawiszMIDIClient" as CFString, &self.midiClient) { [weak self] notificationPtr in
                    guard let self = self else { return }
                    let msgId = notificationPtr.pointee.messageID
                    if msgId == .msgSetupChanged || msgId == .msgObjectAdded || msgId == .msgObjectRemoved {
                        self.midiQueue.async {
                            self.refreshAndBindEndpoints()
                            let payload = self.buildDeviceListPayload()
                            DispatchQueue.main.async {
                                self.notifyListeners("devicesChanged", data: payload)
                            }
                        }
                    }
                }
                if clientStatus != noErr {
                    call.reject("Nie udało się utworzyć klienta CoreMIDI (OSStatus \(clientStatus)).")
                    return
                }
            }

            if self.inputPort == 0 {
                let inStatus = MIDIInputPortCreateWithProtocol(
                    self.midiClient,
                    "KlawiszInputPort" as CFString,
                    ._1_0,
                    &self.inputPort
                ) { [weak self] eventListPtr, srcConnRefCon in
                    guard let self = self else { return }
                    let deviceId: String
                    if let refCon = srcConnRefCon {
                        let uid = Int32(bitPattern: UInt32(truncatingIfNeeded: UInt(bitPattern: refCon)))
                        deviceId = "in:\(uid)"
                    } else {
                        deviceId = "in:0"
                    }
                    self.handleIncomingEventList(eventListPtr, deviceId: deviceId)
                }
                if inStatus != noErr {
                    call.reject("Nie udało się utworzyć portu wejściowego CoreMIDI (OSStatus \(inStatus)).")
                    return
                }
            }

            if self.outputPort == 0 {
                let outStatus = MIDIOutputPortCreate(
                    self.midiClient,
                    "KlawiszOutputPort" as CFString,
                    &self.outputPort
                )
                if outStatus != noErr {
                    call.reject("Nie udało się utworzyć portu wyjściowego CoreMIDI (OSStatus \(outStatus)).")
                    return
                }
            }

            self.refreshAndBindEndpoints()
            var payload = self.buildDeviceListPayload()
            payload["connected"] = true
            payload["sysexEnabled"] = true
            call.resolve(payload)
        }
    }

    @objc public func listDevices(_ call: CAPPluginCall) {
        midiQueue.async { [weak self] in
            guard let self = self else { return }
            if self.midiClient != 0 {
                self.refreshAndBindEndpoints()
            }
            call.resolve(self.buildDeviceListPayload())
        }
    }

    @objc public func sendBytes(_ call: CAPPluginCall) {
        guard let rawArray = call.getArray("bytes") else {
            call.resolve(["sent": false])
            return
        }
        let bytes: [UInt8] = rawArray.compactMap { item in
            if let num = item as? NSNumber {
                return UInt8(truncatingIfNeeded: num.intValue & 0xFF)
            }
            return nil
        }
        guard !bytes.isEmpty else {
            call.resolve(["sent": false])
            return
        }

        let requestedId = call.getString("deviceId") ?? ""

        midiQueue.async { [weak self] in
            guard let self = self else { return }
            guard self.outputPort != 0 else {
                call.reject("Port wyjściowy CoreMIDI nie jest jeszcze otwarty.")
                return
            }

            let destination = self.destinationEndpoints[requestedId] ?? self.destinationEndpoints.values.first
            guard let dest = destination, dest != 0 else {
                call.reject("Brak podłączonego wyjścia MIDI: \(requestedId)")
                return
            }

            if bytes.first == 0xF0 {
                let status = self.sendSysexBytes(bytes, to: dest)
                if status == noErr {
                    call.resolve(["sent": true, "length": bytes.count])
                } else {
                    call.reject("Błąd wysyłania SysEx CoreMIDI (OSStatus \(status)).")
                }
            } else {
                let status = self.sendChannelVoiceBytes(bytes, to: dest)
                if status == noErr {
                    call.resolve(["sent": true, "length": bytes.count])
                } else {
                    call.reject("Błąd wysyłania komunikatu CoreMIDI (OSStatus \(status)).")
                }
            }
        }
    }

    @objc public func disconnect(_ call: CAPPluginCall) {
        midiQueue.async { [weak self] in
            self?.teardownCoreMidi()
            call.resolve(["disconnected": true])
        }
    }

    private func teardownCoreMidi() {
        for (_, src) in connectedSources {
            if inputPort != 0 && src != 0 {
                MIDIPortDisconnectSource(inputPort, src)
            }
        }
        connectedSources.removeAll()
        destinationEndpoints.removeAll()
        sysexBuffers.removeAll()

        if inputPort != 0 {
            MIDIPortDispose(inputPort)
            inputPort = 0
        }
        if outputPort != 0 {
            MIDIPortDispose(outputPort)
            outputPort = 0
        }
        if midiClient != 0 {
            MIDIClientDispose(midiClient)
            midiClient = 0
        }
    }

    private func endpointUniqueId(_ endpoint: MIDIEndpointRef, fallbackIndex: Int) -> Int32 {
        var uid: Int32 = 0
        let status = MIDIObjectGetIntegerProperty(endpoint, kMIDIPropertyUniqueID, &uid)
        return status == noErr ? uid : Int32(fallbackIndex + 1)
    }

    private func endpointStringProperty(_ endpoint: MIDIEndpointRef, property: CFString) -> String {
        var unmanagedStr: Unmanaged<CFString>?
        let status = MIDIObjectGetStringProperty(endpoint, property, &unmanagedStr)
        if status == noErr, let cfStr = unmanagedStr?.takeRetainedValue() {
            return cfStr as String
        }
        return ""
    }

    private func endpointDisplayName(_ endpoint: MIDIEndpointRef, fallback: String) -> String {
        let display = endpointStringProperty(endpoint, property: kMIDIPropertyDisplayName)
        if !display.isEmpty { return display }
        let name = endpointStringProperty(endpoint, property: kMIDIPropertyName)
        if !name.isEmpty { return name }
        return fallback
    }

    private func refreshAndBindEndpoints() {
        let sourceCount = MIDIGetNumberOfSources()
        var activeSourceIds = Set<String>()

        for idx in 0..<sourceCount {
            let src = MIDIGetSource(idx)
            guard src != 0 else { continue }
            let uid = endpointUniqueId(src, fallbackIndex: idx)
            let id = "in:\(uid)"
            activeSourceIds.insert(id)

            if connectedSources[id] == nil && inputPort != 0 {
                let refCon = UnsafeMutableRawPointer(bitPattern: UInt(UInt32(bitPattern: uid)))
                if MIDIPortConnectSource(inputPort, src, refCon) == noErr {
                    connectedSources[id] = src
                }
            }
        }

        for (id, src) in connectedSources where !activeSourceIds.contains(id) {
            if inputPort != 0 {
                MIDIPortDisconnectSource(inputPort, src)
            }
            connectedSources.removeValue(forKey: id)
            sysexBuffers.removeValue(forKey: id)
        }

        destinationEndpoints.removeAll()
        let destCount = MIDIGetNumberOfDestinations()
        for idx in 0..<destCount {
            let dest = MIDIGetDestination(idx)
            guard dest != 0 else { continue }
            let uid = endpointUniqueId(dest, fallbackIndex: idx)
            destinationEndpoints["out:\(uid)"] = dest
        }
    }

    private func buildDeviceListPayload() -> [String: Any] {
        var inputs: [[String: Any]] = []
        let sourceCount = MIDIGetNumberOfSources()
        for idx in 0..<sourceCount {
            let src = MIDIGetSource(idx)
            guard src != 0 else { continue }
            let uid = endpointUniqueId(src, fallbackIndex: idx)
            inputs.append([
                "id": "in:\(uid)",
                "name": endpointDisplayName(src, fallback: "Wejście MIDI #\(idx + 1)"),
                "manufacturer": endpointStringProperty(src, property: kMIDIPropertyManufacturer),
                "state": "connected"
            ])
        }

        var outputs: [[String: Any]] = []
        let destCount = MIDIGetNumberOfDestinations()
        for idx in 0..<destCount {
            let dest = MIDIGetDestination(idx)
            guard dest != 0 else { continue }
            let uid = endpointUniqueId(dest, fallbackIndex: idx)
            outputs.append([
                "id": "out:\(uid)",
                "name": endpointDisplayName(dest, fallback: "Wyjście MIDI #\(idx + 1)"),
                "manufacturer": endpointStringProperty(dest, property: kMIDIPropertyManufacturer),
                "state": "connected"
            ])
        }

        return [
            "inputs": inputs,
            "outputs": outputs
        ]
    }

    private func sendChannelVoiceBytes(_ bytes: [UInt8], to destination: MIDIEndpointRef) -> OSStatus {
        let b0 = bytes[0]
        let b1: UInt8 = bytes.count > 1 ? bytes[1] : 0
        let b2: UInt8 = bytes.count > 2 ? bytes[2] : 0

        let messageType: UInt32 = (b0 >= 0xF0) ? 0x10 : 0x20
        let umpWord: UInt32 = (messageType << 24)
            | (UInt32(b0) << 16)
            | (UInt32(b1) << 8)
            | UInt32(b2)

        var eventList = MIDIEventList()
        let packet = MIDIEventListInit(&eventList, ._1_0)
        var words: [UInt32] = [umpWord]
        _ = MIDIEventListAdd(&eventList, MemoryLayout<MIDIEventList>.size, packet, 0, 1, &words)
        return MIDISendEventList(outputPort, destination, &eventList)
    }

    private func sendSysexBytes(_ bytes: [UInt8], to destination: MIDIEndpointRef) -> OSStatus {
        let dataPtr = UnsafeMutablePointer<UInt8>.allocate(capacity: bytes.count)
        dataPtr.initialize(from: bytes, count: bytes.count)

        let requestPtr = UnsafeMutablePointer<MIDISysexSendRequest>.allocate(capacity: 1)
        requestPtr.initialize(to: MIDISysexSendRequest(
            destination: destination,
            data: dataPtr,
            bytesToSend: UInt32(bytes.count),
            complete: false,
            reserved: (0, 0, 0),
            completionProc: { reqPtr in
                let rawData = UnsafeMutablePointer(mutating: reqPtr.pointee.data)
                rawData.deallocate()
                reqPtr.deinitialize(count: 1)
                reqPtr.deallocate()
            },
            completionRefCon: nil
        ))

        let status = MIDISendSysex(requestPtr)
        if status != noErr {
            dataPtr.deallocate()
            requestPtr.deinitialize(count: 1)
            requestPtr.deallocate()
        }
        return status
    }

    private func handleIncomingEventList(_ eventListPtr: UnsafePointer<MIDIEventList>, deviceId: String) {
        for packet in eventListPtr.unsafeSequence() {
            let words = extractWords(from: packet.pointee)
            parseUmpWords(words, deviceId: deviceId)
        }
    }

    private func extractWords(from packet: MIDIEventPacket) -> [UInt32] {
        let count = min(Int(packet.wordCount), 64)
        var result: [UInt32] = []
        result.reserveCapacity(count)
        var copy = packet
        withUnsafeBytes(of: &copy.words) { rawBuf in
            let uint32Buf = rawBuf.bindMemory(to: UInt32.self)
            for i in 0..<min(count, uint32Buf.count) {
                result.append(uint32Buf[i])
            }
        }
        return result
    }

    private func parseUmpWords(_ words: [UInt32], deviceId: String) {
        var idx = 0
        while idx < words.count {
            let w0 = words[idx]
            let msgType = (w0 >> 28) & 0x0F

            switch msgType {
            case 0x2:
                // MIDI 1.0 Channel Voice (32-bit word)
                let status = UInt8((w0 >> 16) & 0xFF)
                let d1 = UInt8((w0 >> 8) & 0xFF)
                let d2 = UInt8(w0 & 0xFF)
                let statusHigh = status & 0xF0
                if statusHigh == 0xC0 || statusHigh == 0xD0 {
                    emitMidiFrame([Int(status), Int(d1)], deviceId: deviceId)
                } else if statusHigh >= 0x80 && statusHigh <= 0xE0 {
                    emitMidiFrame([Int(status), Int(d1), Int(d2)], deviceId: deviceId)
                }
                idx += 1

            case 0x3:
                // Data 64-bit / SysEx7 (two 32-bit words)
                guard idx + 1 < words.count else { return }
                let w1 = words[idx + 1]
                let sysexStatus = (w0 >> 20) & 0x0F
                let byteCount = min(Int((w0 >> 16) & 0x0F), 6)
                let payloadCandidates: [UInt8] = [
                    UInt8((w0 >> 8) & 0xFF),
                    UInt8(w0 & 0xFF),
                    UInt8((w1 >> 24) & 0xFF),
                    UInt8((w1 >> 16) & 0xFF),
                    UInt8((w1 >> 8) & 0xFF),
                    UInt8(w1 & 0xFF)
                ]
                let chunk = Array(payloadCandidates.prefix(byteCount))

                midiQueue.async { [weak self] in
                    guard let self = self else { return }
                    switch sysexStatus {
                    case 0x0:
                        // Complete SysEx in one packet
                        var frame: [UInt8] = [0xF0]
                        frame.append(contentsOf: chunk)
                        frame.append(0xF7)
                        self.emitMidiFrame(frame.map { Int($0) }, deviceId: deviceId)
                    case 0x1:
                        // Start of multi-packet SysEx
                        var frame: [UInt8] = [0xF0]
                        frame.append(contentsOf: chunk)
                        self.sysexBuffers[deviceId] = frame
                    case 0x2:
                        // Continue SysEx
                        if var existing = self.sysexBuffers[deviceId] {
                            existing.append(contentsOf: chunk)
                            self.sysexBuffers[deviceId] = existing
                        }
                    case 0x3:
                        // End of multi-packet SysEx
                        if var existing = self.sysexBuffers.removeValue(forKey: deviceId) {
                            existing.append(contentsOf: chunk)
                            existing.append(0xF7)
                            self.emitMidiFrame(existing.map { Int($0) }, deviceId: deviceId)
                        }
                    default:
                        break
                    }
                }
                idx += 2

            case 0x4, 0x5:
                // 64-bit / 128-bit MIDI 2.0 UMP — skip word stride safely
                idx += (msgType == 0x5 ? 4 : 2)

            default:
                idx += 1
            }
        }
    }

    private func emitMidiFrame(_ bytes: [Int], deviceId: String) {
        DispatchQueue.main.async { [weak self] in
            self?.notifyListeners("midiMessage", data: [
                "deviceId": deviceId,
                "bytes": bytes
            ])
        }
    }
}
