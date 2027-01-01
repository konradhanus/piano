package com.hanuscommercialarts.klawisz

import android.content.Context
import android.media.midi.MidiDevice
import android.media.midi.MidiDeviceInfo
import android.media.midi.MidiInputPort
import android.media.midi.MidiManager
import android.media.midi.MidiOutputPort
import android.media.midi.MidiReceiver
import android.os.Build
import android.os.Handler
import android.os.Looper
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import java.io.ByteArrayOutputStream
import java.util.concurrent.ConcurrentHashMap

/**
 * Native Android USB / Bluetooth MIDI Plugin backed by `android.media.midi.MidiManager`.
 *
 * Exposes bidirectional Note On / Note Off / CC / Program Change / SysEx I/O to `nativeMidiBridge.js`
 * and `CasioMidiController` (`casioMidi.js`), including Casio LK-280 Ch 3/4 LEDs, Tone Bank
 * (`CC0/CC32/PC`), and full System Exclusive (`F0 ... F7`) A01/B01 calibration frames.
 */
@CapacitorPlugin(name = "NativeMidi")
class NativeMidiPlugin : Plugin() {

    private var midiManager: MidiManager? = null
    private val mainHandler = Handler(Looper.getMainLooper())
    private var callbackRegistered = false

    // Keyed by MidiDeviceInfo.id
    private val openDevices = ConcurrentHashMap<Int, MidiDevice>()
    private val deviceInfos = ConcurrentHashMap<Int, MidiDeviceInfo>()

    // App-side input ports (Android MidiOutputPort: keyboard -> app), keyed by "in:<deviceId>:<portIndex>"
    private val appInputPorts = ConcurrentHashMap<String, MidiOutputPort>()
    // App-side output ports (Android MidiInputPort: app -> keyboard), keyed by "out:<deviceId>:<portIndex>"
    private val appOutputPorts = ConcurrentHashMap<String, MidiInputPort>()

    private val deviceCallback = object : MidiManager.DeviceCallback() {
        override fun onDeviceAdded(device: MidiDeviceInfo) {
            deviceInfos[device.id] = device
            openMidiDevice(device) {
                emitDevicesChanged()
            }
        }

        override fun onDeviceRemoved(device: MidiDeviceInfo) {
            closeMidiDevice(device.id)
            emitDevicesChanged()
        }
    }

    override fun load() {
        midiManager = context.getSystemService(Context.MIDI_SERVICE) as? MidiManager
    }

    override fun handleOnDestroy() {
        teardownAll()
        super.handleOnDestroy()
    }

    @PluginMethod
    fun connect(call: PluginCall) {
        val manager = midiManager ?: (context.getSystemService(Context.MIDI_SERVICE) as? MidiManager).also {
            midiManager = it
        }
        if (manager == null) {
            call.reject("Urządzenie nie obsługuje Android MIDI API.")
            return
        }

        if (!callbackRegistered) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                manager.registerDeviceCallback(
                    MidiManager.TRANSPORT_MIDI_BYTE_STREAM,
                    { runnable -> mainHandler.post(runnable) },
                    deviceCallback
                )
            } else {
                @Suppress("DEPRECATION")
                manager.registerDeviceCallback(deviceCallback, mainHandler)
            }
            callbackRegistered = true
        }

        val currentDevices = getCurrentMidiDevices(manager)
        for (info in currentDevices) {
            deviceInfos[info.id] = info
            if (!openDevices.containsKey(info.id)) {
                openMidiDevice(info) {
                    emitDevicesChanged()
                }
            }
        }

        val result = buildDeviceListPayload()
        result.put("connected", true)
        result.put("sysexEnabled", true)
        call.resolve(result)
    }

    @PluginMethod
    fun listDevices(call: PluginCall) {
        val manager = midiManager
        if (manager != null) {
            val currentDevices = getCurrentMidiDevices(manager)
            val liveIds = currentDevices.map { it.id }.toSet()
            for (existingId in deviceInfos.keys.toList()) {
                if (existingId !in liveIds) {
                    closeMidiDevice(existingId)
                }
            }
            for (info in currentDevices) {
                deviceInfos[info.id] = info
                if (!openDevices.containsKey(info.id)) {
                    openMidiDevice(info) {
                        emitDevicesChanged()
                    }
                }
            }
        }
        call.resolve(buildDeviceListPayload())
    }

    @PluginMethod
    fun sendBytes(call: PluginCall) {
        val deviceId = call.getString("deviceId")
        val jsBytes = call.getArray("bytes")
        if (deviceId.isNullOrBlank() || jsBytes == null || jsBytes.length() == 0) {
            call.resolve(JSObject().put("sent", false))
            return
        }

        val payload = ByteArray(jsBytes.length())
        for (i in 0 until jsBytes.length()) {
            payload[i] = (jsBytes.optInt(i, 0) and 0xFF).toByte()
        }

        val targetPort = appOutputPorts[deviceId] ?: appOutputPorts.values.firstOrNull()
        if (targetPort == null) {
            call.reject("Port wyjściowy MIDI nie jest otwarty: $deviceId")
            return
        }

        try {
            targetPort.send(payload, 0, payload.size)
            call.resolve(JSObject().put("sent", true).put("length", payload.size))
        } catch (ex: Exception) {
            call.reject("Błąd wysyłania komunikatu MIDI: ${ex.message}", ex)
        }
    }

    @PluginMethod
    fun disconnect(call: PluginCall) {
        teardownAll()
        call.resolve(JSObject().put("disconnected", true))
    }

    private fun getCurrentMidiDevices(manager: MidiManager): List<MidiDeviceInfo> {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            manager.getDevicesForTransport(MidiManager.TRANSPORT_MIDI_BYTE_STREAM).toList()
        } else {
            @Suppress("DEPRECATION")
            manager.devices.toList()
        }
    }

    private fun openMidiDevice(info: MidiDeviceInfo, onOpened: () -> Unit) {
        val manager = midiManager ?: return
        manager.openDevice(info, { device ->
            if (device == null) return@openDevice
            openDevices[info.id] = device

            for (portInfo in info.ports) {
                when (portInfo.type) {
                    // Android TYPE_OUTPUT = data flows OUT of hardware keyboard INTO our app (Web MIDI Input)
                    MidiDeviceInfo.PortInfo.TYPE_OUTPUT -> {
                        val portKey = "in:${info.id}:${portInfo.portNumber}"
                        if (!appInputPorts.containsKey(portKey)) {
                            val outPort = device.openOutputPort(portInfo.portNumber)
                            if (outPort != null) {
                                outPort.connect(IncomingMidiFrameReceiver(portKey))
                                appInputPorts[portKey] = outPort
                            }
                        }
                    }
                    // Android TYPE_INPUT = data flows FROM our app INTO hardware keyboard (Web MIDI Output)
                    MidiDeviceInfo.PortInfo.TYPE_INPUT -> {
                        val portKey = "out:${info.id}:${portInfo.portNumber}"
                        if (!appOutputPorts.containsKey(portKey)) {
                            val inPort = device.openInputPort(portInfo.portNumber)
                            if (inPort != null) {
                                appOutputPorts[portKey] = inPort
                            }
                        }
                    }
                }
            }
            onOpened()
        }, mainHandler)
    }

    private fun closeMidiDevice(deviceId: Int) {
        deviceInfos.remove(deviceId)
        val inPrefix = "in:$deviceId:"
        val outPrefix = "out:$deviceId:"

        for (key in appInputPorts.keys.toList()) {
            if (key.startsWith(inPrefix)) {
                try {
                    appInputPorts.remove(key)?.close()
                } catch (_: Exception) {
                }
            }
        }
        for (key in appOutputPorts.keys.toList()) {
            if (key.startsWith(outPrefix)) {
                try {
                    appOutputPorts.remove(key)?.close()
                } catch (_: Exception) {
                }
            }
        }
        try {
            openDevices.remove(deviceId)?.close()
        } catch (_: Exception) {
        }
    }

    private fun teardownAll() {
        val manager = midiManager
        if (manager != null && callbackRegistered) {
            try {
                manager.unregisterDeviceCallback(deviceCallback)
            } catch (_: Exception) {
            }
            callbackRegistered = false
        }
        for (id in deviceInfos.keys.toList()) {
            closeMidiDevice(id)
        }
    }

    private fun buildDeviceListPayload(): JSObject {
        val inputs = JSArray()
        val outputs = JSArray()

        for (info in deviceInfos.values) {
            val props = info.properties
            val name = props.getString(MidiDeviceInfo.PROPERTY_NAME)
                ?: props.getString(MidiDeviceInfo.PROPERTY_PRODUCT)
                ?: "USB MIDI #${info.id}"
            val manufacturer = props.getString(MidiDeviceInfo.PROPERTY_MANUFACTURER) ?: ""

            for (portInfo in info.ports) {
                val portLabel = if (!portInfo.name.isNullOrBlank() && portInfo.name != name) {
                    "$name (${portInfo.name})"
                } else {
                    name
                }
                if (portInfo.type == MidiDeviceInfo.PortInfo.TYPE_OUTPUT) {
                    inputs.put(
                        JSObject()
                            .put("id", "in:${info.id}:${portInfo.portNumber}")
                            .put("name", portLabel)
                            .put("manufacturer", manufacturer)
                            .put("state", "connected")
                    )
                } else if (portInfo.type == MidiDeviceInfo.PortInfo.TYPE_INPUT) {
                    outputs.put(
                        JSObject()
                            .put("id", "out:${info.id}:${portInfo.portNumber}")
                            .put("name", portLabel)
                            .put("manufacturer", manufacturer)
                            .put("state", "connected")
                    )
                }
            }
        }

        return JSObject()
            .put("inputs", inputs)
            .put("outputs", outputs)
    }

    private fun emitDevicesChanged() {
        notifyListeners("devicesChanged", buildDeviceListPayload())
    }

    /**
     * Parses raw Android MIDI byte packets into individual channel messages and complete
     * SysEx (`0xF0 ... 0xF7`) frames before emitting `midiMessage` events to JavaScript.
     */
    private inner class IncomingMidiFrameReceiver(private val portKey: String) : MidiReceiver() {
        private var inSysex = false
        private val sysexBuffer = ByteArrayOutputStream()
        private var runningStatus = 0
        private var pendingStatus = 0
        private var expectedDataBytes = 0
        private val dataBytes = IntArray(2)
        private var dataIndex = 0

        override fun onSend(msg: ByteArray, offset: Int, count: Int, timestamp: Long) {
            val end = offset + count
            var i = offset
            while (i < end) {
                val b = msg[i].toInt() and 0xFF
                i++

                // System Real-Time (0xF8..0xFF): single byte, ignore clock noise without breaking SysEx
                if (b >= 0xF8) {
                    continue
                }

                if (b == 0xF0) {
                    inSysex = true
                    sysexBuffer.reset()
                    sysexBuffer.write(b)
                    pendingStatus = 0
                    expectedDataBytes = 0
                    dataIndex = 0
                    continue
                }

                if (inSysex) {
                    sysexBuffer.write(b)
                    if (b == 0xF7) {
                        inSysex = false
                        emitBytes(sysexBuffer.toByteArray())
                        sysexBuffer.reset()
                    } else if ((b and 0x80) != 0) {
                        // Unexpected status terminated SysEx early
                        inSysex = false
                        sysexBuffer.reset()
                        handleStatusByte(b)
                    }
                    continue
                }

                if ((b and 0x80) != 0) {
                    handleStatusByte(b)
                } else {
                    if (pendingStatus == 0 && runningStatus != 0) {
                        pendingStatus = runningStatus
                        expectedDataBytes = dataLengthForStatus(runningStatus)
                        dataIndex = 0
                    }
                    if (pendingStatus != 0 && expectedDataBytes > 0) {
                        dataBytes[dataIndex++] = b
                        if (dataIndex >= expectedDataBytes) {
                            val frame = ByteArray(1 + expectedDataBytes)
                            frame[0] = pendingStatus.toByte()
                            for (k in 0 until expectedDataBytes) {
                                frame[1 + k] = dataBytes[k].toByte()
                            }
                            emitBytes(frame)
                            pendingStatus = 0
                            dataIndex = 0
                        }
                    }
                }
            }
        }

        private fun handleStatusByte(status: Int) {
            if (status in 0x80..0xEF) {
                runningStatus = status
            } else {
                runningStatus = 0
            }
            val len = dataLengthForStatus(status)
            if (len == 0) {
                pendingStatus = 0
                expectedDataBytes = 0
                dataIndex = 0
            } else {
                pendingStatus = status
                expectedDataBytes = len
                dataIndex = 0
            }
        }

        private fun dataLengthForStatus(status: Int): Int {
            return when (status and 0xF0) {
                0x80, 0x90, 0xA0, 0xB0, 0xE0 -> 2
                0xC0, 0xD0 -> 1
                0xF0 -> when (status) {
                    0xF1, 0xF3 -> 1
                    0xF2 -> 2
                    else -> 0
                }
                else -> 0
            }
        }

        private fun emitBytes(frame: ByteArray) {
            if (frame.isEmpty()) return
            val arr = JSArray()
            for (byte in frame) {
                arr.put(byte.toInt() and 0xFF)
            }
            val event = JSObject()
                .put("deviceId", portKey)
                .put("bytes", arr)
            notifyListeners("midiMessage", event)
        }
    }
}
