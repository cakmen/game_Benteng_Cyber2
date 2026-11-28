export type LumiNavigationAction =
  | { type: 'redirect'; url: string }
  | { type: 'history_back' }
  | { type: 'standalone_notice' };

export interface LumiNavContext {
  search: string;
  configuredUrl: string;
  referrer: string;
  historyLength: number;
  currentHref: string;
}

export function sanitizeSafeReturnUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Allow safe relative paths
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../')
  ) {
    if (trimmed.startsWith('//')) return null;
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function resolveLumiHomeAction(ctx: LumiNavContext): LumiNavigationAction {
  const params = new URLSearchParams(ctx.search);
  const paramCandidate =
    params.get('home') || params.get('lumi') || params.get('returnUrl') || '';
  const safeParamUrl = sanitizeSafeReturnUrl(paramCandidate);
  if (safeParamUrl && safeParamUrl !== ctx.currentHref) {
    return { type: 'redirect', url: safeParamUrl };
  }

  const safeConfigured = sanitizeSafeReturnUrl(ctx.configuredUrl);
  if (safeConfigured && safeConfigured !== ctx.currentHref) {
    return { type: 'redirect', url: safeConfigured };
  }

  const safeReferrer = sanitizeSafeReturnUrl(ctx.referrer);
  if (safeReferrer && safeReferrer !== ctx.currentHref) {
    return { type: 'redirect', url: safeReferrer };
  }

  if (ctx.historyLength > 1) {
    return { type: 'history_back' };
  }

  return { type: 'standalone_notice' };
}

export function triggerReturnToLumiHome(configuredUrl: string): {
  navigated: boolean;
  notice?: string;
} {
  if (typeof window === 'undefined') {
    return { navigated: false };
  }

  // Notify parent frame if embedded inside Lumi iframe/WebView
  if (window.self !== window.top && window.parent) {
    try {
      window.parent.postMessage(
        { type: 'LUMI_RETURN_HOME', source: 'misi-6-cyber-guardian' },
        '*',
      );
    } catch {
      // Ignore cross-origin postMessage restrictions
    }
  }

  const action = resolveLumiHomeAction({
    search: window.location.search,
    configuredUrl,
    referrer: document.referrer || '',
    historyLength: window.history.length,
    currentHref: window.location.href,
  });

  if (action.type === 'redirect') {
    window.location.assign(action.url);
    return { navigated: true };
  }

  if (action.type === 'history_back') {
    window.history.back();
    return { navigated: true };
  }

  return {
    navigated: false,
    notice:
      'Game sedang dibuka langsung tanpa tautan asal Lumi. Untuk mengarahkan tombol ini ke Lumi, buka game dari halaman Lumi, tambahkan ?home=URL_LUMI di alamat web, atau isi LUMI_HOME_URL di src/config/lumi.ts.',
  };
}
