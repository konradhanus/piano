package com.hanuscommercialarts.klawisz

import com.android.billingclient.api.AcknowledgePurchaseParams
import com.android.billingclient.api.BillingClient
import com.android.billingclient.api.BillingClientStateListener
import com.android.billingclient.api.BillingFlowParams
import com.android.billingclient.api.BillingResult
import com.android.billingclient.api.PendingPurchasesParams
import com.android.billingclient.api.ProductDetails
import com.android.billingclient.api.Purchase
import com.android.billingclient.api.PurchasesUpdatedListener
import com.android.billingclient.api.QueryProductDetailsParams
import com.android.billingclient.api.QueryPurchasesParams
import com.getcapacitor.JSArray
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

/**
 * Native Android In-App Purchase Plugin using Google Play Billing Library v8 (`billing-ktx:8.3.0`).
 *
 * Implements the single non-consumable "Remove Ads — Forever" product
 * (`com.hanuscommercialarts.klawisz.remove_ads`) with:
 *  - Zero deprecated v7 APIs (uses `queryPurchasesAsync`, `QueryProductDetailsResult`,
 *    `PendingPurchasesParams.enableOneTimeProducts()`, and `enableAutoServiceReconnection()`).
 *  - Automatic purchase acknowledgement so Google Play never auto-refunds valid purchases.
 *  - Full support for `getProduct`, `purchase`, `restore`, and `getEntitlements`.
 */
@CapacitorPlugin(name = "NativeIap")
class NativeIapPlugin : Plugin(), PurchasesUpdatedListener {

    companion object {
        private const val DEFAULT_PRODUCT_ID = "com.hanuscommercialarts.klawisz.remove_ads"
    }

    private lateinit var billingClient: BillingClient
    private var pendingPurchaseCall: PluginCall? = null
    private var pendingPurchaseProductId: String = DEFAULT_PRODUCT_ID
    private val cachedProducts = mutableMapOf<String, ProductDetails>()

    override fun load() {
        billingClient = BillingClient.newBuilder(context)
            .setListener(this)
            .enablePendingPurchases(
                PendingPurchasesParams.newBuilder()
                    .enableOneTimeProducts()
                    .build()
            )
            .enableAutoServiceReconnection()
            .build()
    }

    override fun handleOnDestroy() {
        if (::billingClient.isInitialized && billingClient.isReady) {
            billingClient.endConnection()
        }
        super.handleOnDestroy()
    }

    private fun withConnectedBilling(onError: (String) -> Unit, onReady: () -> Unit) {
        if (!::billingClient.isInitialized) {
            onError("Google Play Billing nie został zainicjalizowany.")
            return
        }
        if (billingClient.isReady) {
            onReady()
            return
        }
        billingClient.startConnection(object : BillingClientStateListener {
            override fun onBillingSetupFinished(billingResult: BillingResult) {
                if (billingResult.responseCode == BillingClient.BillingResponseCode.OK) {
                    onReady()
                } else {
                    onError(billingResult.debugMessage.ifBlank { "Sklep Google Play jest niedostępny (kod ${billingResult.responseCode})." })
                }
            }

            override fun onBillingServiceDisconnected() {
                // Auto-service reconnection is enabled in Billing v8
            }
        })
    }

    private fun queryProductInternal(
        productId: String,
        onError: (String) -> Unit,
        onFound: (ProductDetails) -> Unit
    ) {
        val product = QueryProductDetailsParams.Product.newBuilder()
            .setProductId(productId)
            .setProductType(BillingClient.ProductType.INAPP)
            .build()

        val params = QueryProductDetailsParams.newBuilder()
            .setProductList(listOf(product))
            .build()

        billingClient.queryProductDetailsAsync(params) { billingResult, queryProductDetailsResult ->
            if (billingResult.responseCode != BillingClient.BillingResponseCode.OK) {
                onError(billingResult.debugMessage.ifBlank { "Nie udało się pobrać ceny produktu z Google Play." })
                return@queryProductDetailsAsync
            }
            val details = queryProductDetailsResult.productDetailsList.firstOrNull { it.productId == productId }
            if (details == null) {
                onError("Produkt $productId nie jest jeszcze opublikowany w Google Play Console.")
                return@queryProductDetailsAsync
            }
            cachedProducts[productId] = details
            onFound(details)
        }
    }

    @PluginMethod
    fun getProduct(call: PluginCall) {
        val productId = call.getString("productId") ?: DEFAULT_PRODUCT_ID
        withConnectedBilling(
            onError = { msg -> call.reject(msg) },
            onReady = {
                queryProductInternal(
                    productId = productId,
                    onError = { msg -> call.reject(msg) },
                    onFound = { details ->
                        val offer = details.oneTimePurchaseOfferDetails
                        val payload = JSObject()
                            .put("productId", details.productId)
                            .put("title", details.name)
                            .put("description", details.description)
                            .put("price", offer?.formattedPrice ?: "")
                            .put("currency", offer?.priceCurrencyCode ?: "")
                            .put("priceMicros", offer?.priceAmountMicros ?: 0L)
                        call.resolve(payload)
                    }
                )
            }
        )
    }

    @PluginMethod
    fun purchase(call: PluginCall) {
        val productId = call.getString("productId") ?: DEFAULT_PRODUCT_ID
        val hostActivity = activity
        if (hostActivity == null) {
            call.reject("Brak aktywnego okna aplikacji do rozpoczęcia zakupu.")
            return
        }
        if (pendingPurchaseCall != null) {
            call.reject("Inny zakup jest już w toku.")
            return
        }

        withConnectedBilling(
            onError = { msg -> call.reject(msg) },
            onReady = {
                val launchWithDetails: (ProductDetails) -> Unit = { details ->
                    val productDetailsParams = BillingFlowParams.ProductDetailsParams.newBuilder()
                        .setProductDetails(details)
                        .build()
                    val flowParams = BillingFlowParams.newBuilder()
                        .setProductDetailsParamsList(listOf(productDetailsParams))
                        .build()

                    pendingPurchaseCall = call
                    pendingPurchaseProductId = productId

                    hostActivity.runOnUiThread {
                        val launchResult = billingClient.launchBillingFlow(hostActivity, flowParams)
                        if (launchResult.responseCode != BillingClient.BillingResponseCode.OK) {
                            val activeCall = pendingPurchaseCall
                            pendingPurchaseCall = null
                            if (launchResult.responseCode == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
                                activeCall?.resolve(
                                    JSObject()
                                        .put("purchased", true)
                                        .put("isAdFree", true)
                                        .put("alreadyOwned", true)
                                )
                            } else {
                                activeCall?.reject(
                                    launchResult.debugMessage.ifBlank {
                                        "Nie udało się otworzyć okna zakupu Google Play (kod ${launchResult.responseCode})."
                                    }
                                )
                            }
                        }
                    }
                }

                val cached = cachedProducts[productId]
                if (cached != null) {
                    launchWithDetails(cached)
                } else {
                    queryProductInternal(
                        productId = productId,
                        onError = { msg -> call.reject(msg) },
                        onFound = launchWithDetails
                    )
                }
            }
        )
    }

    override fun onPurchasesUpdated(billingResult: BillingResult, purchases: MutableList<Purchase>?) {
        val call = pendingPurchaseCall
        val targetProductId = pendingPurchaseProductId

        when (billingResult.responseCode) {
            BillingClient.BillingResponseCode.OK -> {
                val matched = purchases?.firstOrNull { it.products.contains(targetProductId) }
                if (matched == null) {
                    pendingPurchaseCall = null
                    call?.resolve(
                        JSObject()
                            .put("purchased", false)
                            .put("isAdFree", false)
                            .put("message", "Nie otrzymano potwierdzenia transakcji.")
                    )
                    return
                }

                when (matched.purchaseState) {
                    Purchase.PurchaseState.PURCHASED -> {
                        acknowledgeIfNeeded(matched) {
                            pendingPurchaseCall = null
                            call?.resolve(
                                JSObject()
                                    .put("purchased", true)
                                    .put("isAdFree", true)
                                    .put("owned", true)
                                    .put("orderId", matched.orderId ?: "")
                                    .put("transactionId", matched.orderId ?: matched.purchaseToken)
                            )
                        }
                    }
                    Purchase.PurchaseState.PENDING -> {
                        pendingPurchaseCall = null
                        call?.resolve(
                            JSObject()
                                .put("purchased", false)
                                .put("pending", true)
                                .put("isAdFree", false)
                        )
                    }
                    else -> {
                        pendingPurchaseCall = null
                        call?.resolve(
                            JSObject()
                                .put("purchased", false)
                                .put("isAdFree", false)
                        )
                    }
                }
            }

            BillingClient.BillingResponseCode.USER_CANCELED -> {
                pendingPurchaseCall = null
                call?.resolve(
                    JSObject()
                        .put("purchased", false)
                        .put("cancelled", true)
                        .put("isAdFree", false)
                )
            }

            BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED -> {
                pendingPurchaseCall = null
                call?.resolve(
                    JSObject()
                        .put("purchased", true)
                        .put("isAdFree", true)
                        .put("alreadyOwned", true)
                )
            }

            else -> {
                pendingPurchaseCall = null
                call?.reject(
                    billingResult.debugMessage.ifBlank {
                        "Zakup nie powiódł się (Google Play kod ${billingResult.responseCode})."
                    }
                )
            }
        }
    }

    @PluginMethod
    fun restore(call: PluginCall) {
        queryActiveEntitlements(call, isRestore = true)
    }

    @PluginMethod
    fun getEntitlements(call: PluginCall) {
        queryActiveEntitlements(call, isRestore = false)
    }

    private fun queryActiveEntitlements(call: PluginCall, isRestore: Boolean) {
        val targetProductId = call.getString("productId") ?: DEFAULT_PRODUCT_ID

        withConnectedBilling(
            onError = { msg -> call.reject(msg) },
            onReady = {
                val params = QueryPurchasesParams.newBuilder()
                    .setProductType(BillingClient.ProductType.INAPP)
                    .build()

                billingClient.queryPurchasesAsync(params) { billingResult, purchasesList ->
                    if (billingResult.responseCode != BillingClient.BillingResponseCode.OK) {
                        call.reject(
                            billingResult.debugMessage.ifBlank {
                                "Nie udało się odczytać zakupów z Google Play (kod ${billingResult.responseCode})."
                            }
                        )
                        return@queryPurchasesAsync
                    }

                    val ownedIds = mutableSetOf<String>()
                    val unacknowledged = mutableListOf<Purchase>()

                    for (purchase in purchasesList) {
                        if (purchase.purchaseState == Purchase.PurchaseState.PURCHASED) {
                            ownedIds.addAll(purchase.products)
                            if (!purchase.isAcknowledged) {
                                unacknowledged.add(purchase)
                            }
                        }
                    }

                    val finishResolve = {
                        val jsIds = JSArray()
                        ownedIds.forEach { jsIds.put(it) }
                        val isAdFree = ownedIds.contains(targetProductId)
                        val result = JSObject()
                            .put("isAdFree", isAdFree)
                            .put("owned", isAdFree)
                            .put("authoritative", true)
                            .put("productIds", jsIds)
                        if (isRestore) {
                            result.put("restored", isAdFree)
                        }
                        call.resolve(result)
                    }

                    if (unacknowledged.isEmpty()) {
                        finishResolve()
                    } else {
                        var remaining = unacknowledged.size
                        for (p in unacknowledged) {
                            acknowledgeIfNeeded(p) {
                                remaining -= 1
                                if (remaining <= 0) {
                                    finishResolve()
                                }
                            }
                        }
                    }
                }
            }
        )
    }

    private fun acknowledgeIfNeeded(purchase: Purchase, onDone: () -> Unit) {
        if (purchase.isAcknowledged) {
            onDone()
            return
        }
        val ackParams = AcknowledgePurchaseParams.newBuilder()
            .setPurchaseToken(purchase.purchaseToken)
            .build()
        billingClient.acknowledgePurchase(ackParams) {
            onDone()
        }
    }
}
