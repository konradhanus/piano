package com.hanuscommercialarts.klawisz

import android.os.Bundle
import com.getcapacitor.BridgeActivity

class MainActivity : BridgeActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        registerPlugin(NativeMidiPlugin::class.java)
        registerPlugin(NativeIapPlugin::class.java)
        super.onCreate(savedInstanceState)
    }
}
