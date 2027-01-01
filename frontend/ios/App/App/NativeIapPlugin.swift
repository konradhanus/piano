import Foundation
import StoreKit
import Capacitor

/// Native iOS In-App Purchase Plugin built directly on Apple StoreKit 2 (zero third-party SDKs).
///
/// Implements the non-consumable "Remove Ads — Forever" IAP (`com.hanuscommercialarts.klawisz.remove_ads`):
/// - `getProduct`: localized price & metadata from App Store (`Product.products(for:)`)
/// - `purchase`: native StoreKit 2 checkout (`product.purchase()`) + transaction verification & finish
/// - `restore`: explicit Apple Guideline 3.1.1 restore (`AppStore.sync()` + `Transaction.currentEntitlements`)
/// - `getEntitlements`: silent startup ownership verification (`Transaction.currentEntitlements`)
@objc(NativeIapPlugin)
public class NativeIapPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "NativeIapPlugin"
    public let jsName = "NativeIap"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "getProduct", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "purchase", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "restore", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "getEntitlements", returnType: CAPPluginReturnPromise)
    ]

    private static let defaultProductId = "com.hanuscommercialarts.klawisz.remove_ads"
    private var updatesTask: Task<Void, Never>?

    override public func load() {
        updatesTask = listenForTransactionUpdates()
    }

    deinit {
        updatesTask?.cancel()
    }

    private func listenForTransactionUpdates() -> Task<Void, Never> {
        Task.detached { [weak self] in
            for await result in Transaction.updates {
                if case .verified(let transaction) = result {
                    await transaction.finish()
                    let productId = transaction.productID
                    let revoked = transaction.revocationDate != nil
                    DispatchQueue.main.async {
                        self?.notifyListeners("entitlementChanged", data: [
                            "productId": productId,
                            "isAdFree": !revoked && productId == Self.defaultProductId
                        ])
                    }
                }
            }
        }
    }

    private func resolveCurrencyCode(for product: Product) -> String {
        if #available(iOS 16.0, *) {
            return product.priceFormatStyle.currencyCode
        }
        return Locale.current.currencyCode ?? ""
    }

    private func priceInMicros(for product: Product) -> Int64 {
        let decimalMicros = product.price * Decimal(1_000_000)
        return NSDecimalNumber(decimal: decimalMicros).int64Value
    }

    @objc public func getProduct(_ call: CAPPluginCall) {
        let productId = call.getString("productId") ?? Self.defaultProductId

        Task {
            do {
                let products = try await Product.products(for: [productId])
                guard let product = products.first else {
                    call.reject("Produkt \(productId) nie został jeszcze skonfigurowany w App Store Connect.")
                    return
                }
                call.resolve([
                    "productId": product.id,
                    "title": product.displayName,
                    "description": product.description,
                    "price": product.displayPrice,
                    "currency": resolveCurrencyCode(for: product),
                    "priceMicros": priceInMicros(for: product)
                ])
            } catch {
                call.reject("Nie udało się pobrać ceny z App Store: \(error.localizedDescription)")
            }
        }
    }

    @objc public func purchase(_ call: CAPPluginCall) {
        let productId = call.getString("productId") ?? Self.defaultProductId

        Task {
            do {
                let products = try await Product.products(for: [productId])
                guard let product = products.first else {
                    call.reject("Produkt \(productId) nie jest dostępny w App Store.")
                    return
                }

                let result = try await product.purchase()
                switch result {
                case .success(let verification):
                    switch verification {
                    case .verified(let transaction):
                        await transaction.finish()
                        call.resolve([
                            "purchased": true,
                            "isAdFree": true,
                            "owned": true,
                            "transactionId": String(transaction.id)
                        ])
                    case .unverified(_, let verificationError):
                        call.reject("Nie udało się zweryfikować transakcji App Store: \(verificationError.localizedDescription)")
                    }

                case .userCancelled:
                    call.resolve([
                        "purchased": false,
                        "cancelled": true,
                        "isAdFree": false
                    ])

                case .pending:
                    call.resolve([
                        "purchased": false,
                        "pending": true,
                        "isAdFree": false
                    ])

                @unknown default:
                    call.resolve([
                        "purchased": false,
                        "isAdFree": false
                    ])
                }
            } catch {
                call.reject("Błąd zakupu w App Store: \(error.localizedDescription)")
            }
        }
    }

    @objc public func restore(_ call: CAPPluginCall) {
        let targetProductId = call.getString("productId") ?? Self.defaultProductId

        Task {
            do {
                try await AppStore.sync()
                let ownedIds = await collectVerifiedEntitlements()
                let isAdFree = ownedIds.contains(targetProductId)
                call.resolve([
                    "restored": isAdFree,
                    "isAdFree": isAdFree,
                    "owned": isAdFree,
                    "authoritative": true,
                    "productIds": Array(ownedIds)
                ])
            } catch {
                call.reject("Nie udało się przywrócić zakupów z App Store: \(error.localizedDescription)")
            }
        }
    }

    @objc public func getEntitlements(_ call: CAPPluginCall) {
        let targetProductId = call.getString("productId") ?? Self.defaultProductId

        Task {
            let ownedIds = await collectVerifiedEntitlements()
            let isAdFree = ownedIds.contains(targetProductId)
            call.resolve([
                "isAdFree": isAdFree,
                "owned": isAdFree,
                "authoritative": true,
                "productIds": Array(ownedIds)
            ])
        }
    }

    private func collectVerifiedEntitlements() async -> Set<String> {
        var ownedIds = Set<String>()
        for await result in Transaction.currentEntitlements {
            if case .verified(let transaction) = result {
                if transaction.revocationDate == nil {
                    ownedIds.insert(transaction.productID)
                }
            }
        }
        return ownedIds
    }
}
