export type EventoAnalitica =
  | 'modulo_abierto'
  | 'pieza_colocada'
  | 'quiz_respondida'
  | 'quiz_completado'
  | 'pais_tocado'
  | 'sugerencia_enviada';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __TGL_GA_ID?: string;
    __TGL_TRACK?: (evento: EventoAnalitica, params?: Record<string, string | number | boolean>) => void;
  }
}

export function trackEvent(
  evento: EventoAnalitica,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined') return;
  if (typeof window.__TGL_TRACK === 'function') {
    window.__TGL_TRACK(evento, params);
  }
}
