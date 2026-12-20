'use client';

import { useRouter } from 'next/navigation';

type NavigationApi = { canGoBack?: boolean };

// True only when the previous history entry is a page on this site.
function canGoBackInSite(): boolean {
  // Navigation API, where supported: canGoBack is false when the previous entry
  // is on another origin or there is none.
  const nav = (window as unknown as { navigation?: NavigationApi }).navigation;
  if (nav && typeof nav.canGoBack === 'boolean') return nav.canGoBack;

  // Older browsers: fall back to the referrer. This misses client-side navigations
  // (the referrer stays the landing page's), so it errs toward the fallback route
  // rather than ever sending the visitor off-site.
  try {
    return !!document.referrer && new URL(document.referrer).origin === window.location.origin;
  } catch {
    return false;
  }
}

/**
 * Returns a handler for in-page "Back" buttons: goes back when the visitor came
 * from within the site (preserving scroll position), otherwise navigates to
 * `fallback` — so a visitor who landed directly from a search result or a shared
 * link isn't sent to a blank tab or another website.
 */
export function useBackOr(fallback: string) {
  const router = useRouter();
  return () => {
    if (canGoBackInSite()) router.back();
    else router.push(fallback);
  };
}
