/**
 * Discreet Steinway Ebony Bottom Ad Banner Safe-Space Slot.
 *
 * - Immediately unmounts (`return null`) whenever `isAdFree === true`.
 * - Renders ONLY when `!isAdFree` AND (`IS_STORE_BUILD` || native platform || `bannerVisible`).
 * - Reserves clean bottom safe space (`min-height: 52px` or exact native banner height)
 *   outside `<main>` so playable piano keys are NEVER overlapped.
 * - Includes a quiet, unobtrusive "Usuń reklamy" button opening `RemoveAdsModal`.
 */

import React from 'react';
import { IS_STORE_BUILD } from '../data/storeEdition.js';
import { isNativeApp } from '../services/nativePlatform.js';
import { monetization } from '../services/monetization.js';

export function shouldShowAdBannerSlot(monetizationState = null) {
  const snap = monetizationState || monetization.getSnapshot();
  if (snap?.isAdFree) return false;
  return Boolean(IS_STORE_BUILD || isNativeApp() || snap?.isNative || snap?.bannerVisible);
}

export default function AdBannerSlot({
  monetizationState = null,
  onOpenRemoveAds,
}) {
  const snap = monetizationState || monetization.getSnapshot();
  if (!shouldShowAdBannerSlot(snap)) {
    return null;
  }

  const nativeBannerActive = Boolean(snap?.bannerVisible);
  const reservedPx = Math.max(52, Number(snap?.bannerHeightPx) || 0);

  return (
    <aside
      className={`ad-banner-slot ${nativeBannerActive ? 'ad-banner-slot--native' : ''}`}
      data-testid="ad-banner-slot"
      aria-label="Pasek reklamowy"
    >
      <div className="ad-banner-slot__strip">
        <span className="ad-banner-slot__label">Reklama</span>
        <button
          type="button"
          className="ad-banner-slot__remove-btn"
          data-testid="ad-banner-remove-btn"
          onClick={onOpenRemoveAds}
        >
          Usuń reklamy
        </button>
      </div>

      {nativeBannerActive ? (
        <div
          className="ad-banner-slot__reserve"
          style={{ minHeight: `${reservedPx}px` }}
          aria-hidden="true"
        />
      ) : (
        <div className="ad-banner-slot__placeholder" aria-hidden="true">
          <span>Wersja z reklamami · jednorazowe usunięcie bez subskrypcji</span>
        </div>
      )}
    </aside>
  );
}
