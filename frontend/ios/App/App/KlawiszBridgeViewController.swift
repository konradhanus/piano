import UIKit
import Capacitor

/// Custom Capacitor 8 BridgeViewController that registers Klawisz's native Swift plugins
/// (`NativeMidi` for CoreMIDI + AVAudioSession playback override, `NativeIap` for StoreKit 2).
class KlawiszBridgeViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(NativeMidiPlugin())
        bridge?.registerPluginInstance(NativeIapPlugin())
    }
}
