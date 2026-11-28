export type BackHomeStrategy =
  | { type: 'history_back'; fallbackReferrer: string | null; canCloseOpener: boolean }
  | { type: 'referrer'; url: string }
  | { type: 'close_tab' }
  | { type: 'game_title' };

export interface BrowserBackContext {
  historyLength: number;
  referrer: string;
  currentHref: string;
  hasOpener: boolean;
}

export function sanitizeReferrerUrl(raw: string, currentHref: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      parsed.toString() !== currentHref
    ) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function resolveBackHomeStrategy(ctx: BrowserBackContext): BackHomeStrategy {
  const safeReferrer = sanitizeReferrerUrl(ctx.referrer, ctx.currentHref);

  if (ctx.historyLength > 1) {
    return {
      type: 'history_back',
      fallbackReferrer: safeReferrer,
      canCloseOpener: ctx.hasOpener,
    };
  }

  if (safeReferrer) {
    return { type: 'referrer', url: safeReferrer };
  }

  if (ctx.hasOpener) {
    return { type: 'close_tab' };
  }

  return { type: 'game_title' };
}

export function navigateBackHome(onFallbackTitle: () => void): void {
  if (typeof window === 'undefined') {
    onFallbackTitle();
    return;
  }

  const hasOpener = Boolean(window.opener && !window.opener.closed);
  const strategy = resolveBackHomeStrategy({
    historyLength: window.history.length,
    referrer: document.referrer || '',
    currentHref: window.location.href,
    hasOpener,
  });

  if (strategy.type === 'history_back') {
    const beforeHref = window.location.href;
    window.history.back();

    // If history.back() could not leave this page (e.g., initial blank history entry),
    // gracefully fall back to referrer, closing popup tab, or game title screen.
    window.setTimeout(() => {
      if (window.location.href === beforeHref) {
        if (strategy.fallbackReferrer) {
          window.location.assign(strategy.fallbackReferrer);
        } else if (strategy.canCloseOpener) {
          window.close();
        } else {
          onFallbackTitle();
        }
      }
    }, 250);
    return;
  }

  if (strategy.type === 'referrer') {
    window.location.assign(strategy.url);
    return;
  }

  if (strategy.type === 'close_tab') {
    window.close();
    window.setTimeout(() => {
      onFallbackTitle();
    }, 150);
    return;
  }

  onFallbackTitle();
}
