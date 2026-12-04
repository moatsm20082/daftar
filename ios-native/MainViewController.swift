import UIKit
import Capacitor

// Daftar's own screen controller: the same Capacitor web view, plus the print plugin.
class MainViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(PrintPlugin())
    }
}
