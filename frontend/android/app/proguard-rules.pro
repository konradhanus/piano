# Klawisz — ProGuard / R8 Rules for Capacitor 8, Custom Kotlin Plugins, Play Billing v8 & AdMob

# Keep custom Capacitor plugins and their @PluginMethod reflection targets
-keep class com.hanuscommercialarts.klawisz.** { *; }
-keepclassmembers class * extends com.getcapacitor.Plugin {
    @com.getcapacitor.PluginMethod <methods>;
}
-keep @com.getcapacitor.annotation.CapacitorPlugin class * { *; }

# Keep Capacitor WebView bridge interfaces
-keep class com.getcapacitor.** { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# Keep Google Play Billing Library v8 classes
-keep class com.android.billingclient.api.** { *; }
-keep class com.google.android.gms.internal.play_billing.** { *; }

# Keep Google Mobile Ads & UMP consent SDK classes
-keep class com.google.android.gms.ads.** { *; }
-keep class com.google.android.ump.** { *; }
-keep class com.getcapacitor.community.admob.** { *; }

# Keep Kotlin metadata for reflection / serialization safety
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod,SourceFile,LineNumberTable
-dontwarn com.google.android.play.core.**
