/**
 * Calm Steinway Ebony & Hammer Brass "Remove Ads — Forever" One-Time IAP Modal.
 *
 * App Store Guideline 3.1.1 & Google Play / EU GDPR compliant:
 *  - Dynamic localized price via `monetization.getRemoveAdsProduct()`
 *  - Prominent "Przywróć zakupy" button with inline status feedback
 *  - EU/GDPR "Ustawienia prywatności reklam" button via `monetization.openPrivacyOptions()`
 *  - Direct links to Privacy Policy, Terms of Use, and Support
 *  - Zero purple, zero nested cards, zero pill soup, natural sentence case
 */

import React, { useEffect, useRef, useState } from 'react';
import { monetization } from '../services/monetization.js';
import { IS_STORE_BUILD, STORE_EDITION_META } from '../data/storeEdition.js';

const INCLUDED_BENEFITS = [
  'Brak banerów i przerw reklamowych na wszystkich ekranach',
  'Pełne skupienie podczas treningu i trybu CHEATER',
  'Wszystkie 5 poziomów trudności i 80 lekcji Akademii',
  'Natywne wsparcie klawiatur USB i Bluetooth MIDI',
];

export default function RemoveAdsModal({
  open,
  onClose,
  monetizationState = null,
}) {
  const dialogRef = useRef(null);
  const [product, setProduct] = useState(() => monetizationState?.product || monetization.getSnapshot().product);
  const [busyAction, setBusyAction] = useState(''); // '' | 'purchase' | 'restore' | 'privacy'
  const [statusFeedback, setStatusFeedback] = useState(null); // { tone: 'ok' | 'err' | 'info', text: string }

  const snap = monetizationState || monetization.getSnapshot();
  const isAdFree = Boolean(snap.isAdFree);
  const isPurchasing = busyAction === 'purchase' || Boolean(snap.purchasing);
  const isRestoring = busyAction === 'restore' || Boolean(snap.restoring);
  const showPrivacyBtn = Boolean(
    !isAdFree && (snap.canShowPrivacyOptions || snap.isNative || IS_STORE_BUILD)
  );

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) dlg.showModal();
    else if (!open && dlg.open) dlg.close();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    let active = true;
    setStatusFeedback(null);
    monetization
      .getRemoveAdsProduct()
      .then((info) => {
        if (active && info) setProduct(info);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [open]);

  useEffect(() => {
    if (snap?.product) {
      setProduct(snap.product);
    }
  }, [snap?.product?.price, snap?.product?.productId]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) onClose();
  };

  const handlePurchase = async () => {
    if (isPurchasing || isRestoring) return;
    setBusyAction('purchase');
    setStatusFeedback(null);
    try {
      const res = await monetization.purchaseRemoveAds();
      if (res?.isAdFree || res?.purchased) {
        setStatusFeedback({
          tone: 'ok',
          text: res.message || 'Dziękujemy! Wszystkie reklamy zostały usunięte na zawsze.',
        });
      } else if (res?.cancelled) {
        setStatusFeedback({
          tone: 'info',
          text: res.message || 'Zakup został anulowany.',
        });
      } else if (res?.pending) {
        setStatusFeedback({
          tone: 'info',
          text: res.message || 'Zakup oczekuje na zatwierdzenie.',
        });
      } else {
        setStatusFeedback({
          tone: 'err',
          text: res?.message || 'Nie udało się sfinalizować zakupu. Spróbuj ponownie.',
        });
      }
    } catch (err) {
      setStatusFeedback({
        tone: 'err',
        text:
          err?.message ||
          'Zakup „Bez reklam” jest dostępny w aplikacji mobilnej Klawisz (App Store i Google Play).',
      });
    } finally {
      setBusyAction('');
    }
  };

  const handleRestore = async () => {
    if (isPurchasing || isRestoring) return;
    setBusyAction('restore');
    setStatusFeedback(null);
    try {
      const res = await monetization.restorePurchases();
      if (res?.restored || res?.isAdFree) {
        setStatusFeedback({
          tone: 'ok',
          text: res.message || 'Przywrócono zakup! Wersja bez reklam jest aktywna.',
        });
      } else {
        setStatusFeedback({
          tone: 'info',
          text: res?.message || 'Nie znaleziono wcześniejszych zakupów dla tego konta.',
        });
      }
    } catch (err) {
      setStatusFeedback({
        tone: 'err',
        text: err?.message || 'Nie udało się przywrócić zakupów. Spróbuj ponownie.',
      });
    } finally {
      setBusyAction('');
    }
  };

  const handleOpenPrivacyOptions = async () => {
    if (busyAction) return;
    setBusyAction('privacy');
    setStatusFeedback(null);
    try {
      const res = await monetization.openPrivacyOptions();
      setStatusFeedback({
        tone: res?.opened ? 'ok' : 'info',
        text:
          res?.message ||
          'Ustawienia prywatności reklam są dostępne w aplikacji mobilnej w regionach objętych RODO.',
      });
    } catch (err) {
      setStatusFeedback({
        tone: 'err',
        text: err?.message || 'Nie udało się otworzyć ustawień prywatności reklam.',
      });
    } finally {
      setBusyAction('');
    }
  };

  const displayPrice = product?.price || '19,99 zł';

  return (
    <dialog
      ref={dialogRef}
      className="remove-ads-dialog"
      data-testid="remove-ads-modal"
      aria-labelledby="remove-ads-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="remove-ads-sheet">
        <div className="remove-ads-sheet__head">
          <div>
            <h2 id="remove-ads-title" className="remove-ads-sheet__title">
              {isAdFree ? 'Masz już wersję bez reklam' : 'Wersja bez reklam (Na zawsze)'}
            </h2>
            <p className="remove-ads-sheet__sub">
              {isAdFree
                ? 'Wszystkie banery i przerwy reklamowe są trwale wyłączone na Twoim koncie.'
                : 'Jednorazowy zakup — zero subskrypcji i żadnych odnowień.'}
            </p>
          </div>
          <button type="button" className="btn btn--sm" onClick={onClose}>
            Zamknij
          </button>
        </div>

        <hr className="hrule" />

        {isAdFree ? (
          <div className="remove-ads-owned" data-testid="remove-ads-owned-state">
            <div className="remove-ads-owned__badge">
              <span className="status-dot status-dot--sage" aria-hidden="true" />
              <span>Status Pro aktywny — dziękujemy za wsparcie studia Klawisz.</span>
            </div>
            <ul className="remove-ads-benefits">
              {INCLUDED_BENEFITS.map((item) => (
                <li key={item} className="remove-ads-benefits__item">
                  <span className="remove-ads-benefits__mark" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <ul className="remove-ads-benefits">
              {INCLUDED_BENEFITS.map((item) => (
                <li key={item} className="remove-ads-benefits__item">
                  <span className="remove-ads-benefits__mark" aria-hidden="true">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <hr className="hrule" />

            <div className="remove-ads-offer">
              <div className="remove-ads-price-block">
                <span className="remove-ads-price" data-testid="remove-ads-price">
                  {displayPrice}
                </span>
                <span className="remove-ads-price-note">jednorazowo · bez subskrypcji</span>
              </div>

              <div className="remove-ads-actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  data-testid="purchase-remove-ads-btn"
                  disabled={isPurchasing || isRestoring}
                  aria-busy={isPurchasing}
                  onClick={handlePurchase}
                >
                  {isPurchasing ? 'Przetwarzanie…' : 'Kup bez reklam'}
                </button>
                <button
                  type="button"
                  className="btn"
                  data-testid="restore-purchases-btn"
                  disabled={isPurchasing || isRestoring}
                  aria-busy={isRestoring}
                  onClick={handleRestore}
                >
                  {isRestoring ? 'Przywracanie…' : 'Przywróć zakupy'}
                </button>
              </div>
            </div>
          </>
        )}

        {statusFeedback && (
          <div
            className={`remove-ads-status remove-ads-status--${statusFeedback.tone}`}
            data-testid="remove-ads-status"
            role="status"
            aria-live="polite"
          >
            <span
              className={`status-dot ${
                statusFeedback.tone === 'ok'
                  ? 'status-dot--sage'
                  : statusFeedback.tone === 'err'
                  ? 'status-dot--vermilion'
                  : 'status-dot--brass'
              }`}
              aria-hidden="true"
            />
            <span>{statusFeedback.text}</span>
          </div>
        )}

        <hr className="hrule" />

        <div className="remove-ads-foot">
          {showPrivacyBtn && (
            <button
              type="button"
              className="btn btn--ghost btn--sm remove-ads-privacy-btn"
              data-testid="ad-privacy-options-btn"
              disabled={busyAction === 'privacy'}
              onClick={handleOpenPrivacyOptions}
            >
              {busyAction === 'privacy' ? 'Otwieranie…' : 'Ustawienia prywatności reklam'}
            </button>
          )}

          <nav className="remove-ads-legal" aria-label="Dokumenty prawne i pomoc">
            <a
              href={STORE_EDITION_META.privacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="remove-ads-legal__link"
            >
              Polityka prywatności
            </a>
            <span className="remove-ads-legal__sep" aria-hidden="true">/</span>
            <a
              href={STORE_EDITION_META.termsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="remove-ads-legal__link"
            >
              Regulamin
            </a>
            <span className="remove-ads-legal__sep" aria-hidden="true">/</span>
            <a
              href={STORE_EDITION_META.supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="remove-ads-legal__link"
            >
              Pomoc
            </a>
          </nav>
        </div>
      </div>
    </dialog>
  );
}
