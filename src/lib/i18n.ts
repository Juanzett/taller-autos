export type Lang = 'es' | 'en' | 'ja';

export const LANG_KEY = 'tgl_lang';
export const NICK_KEY = 'tgl_pilot_name';

export function getLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  const v = localStorage.getItem(LANG_KEY);
  return v === 'en' || v === 'ja' ? v : 'es';
}

export function setLang(lang: Lang): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang;
  window.dispatchEvent(new CustomEvent('tgl:lang', { detail: lang }));
}

export const UI_DICT: Record<Lang, Record<string, string>> = {
  es: {
    'nav.taller': 'Taller',
    'nav.disciplinas': 'Disciplinas',
    'nav.guias': 'Guías',
    'nav.conceptos': 'Conceptos',
    'nav.carreras': 'Carreras',
    'nav.marcas': 'Marcas',
    'nav.comunidad': 'Comunidad',
    'nav.ranking': 'Ranking',
    'nav.contacto': 'Contacto',
    'nav.donar': 'Donar',
    'hero.eyebrow': 'Street Garage · Mobile-first · 100% gratis',
    'hero.title.a': 'Aprendé de autos',
    'hero.title.hl': 'armando',
    'hero.title.b': 'y probando.',
    'hero.lead':
      'Mecánica interactiva, drift, F1, rally, TC, WEC, drag, guías de manejo y comparativas técnicas claras. Sin registro y pensado primero para el celular.',
    'hero.cta.taller': 'Entrar al Taller',
    'hero.cta.drift': 'Explorar Drift',
    'hero.cta.donar': 'Donar',
    'home.pillars.eyebrow': 'Los 4 pilares',
    'home.pillars.title': '¿Por dónde empezás?',
    'home.reads.eyebrow': 'Destacado de la semana',
    'home.reads.title': 'Lecturas rápidas',
    'home.explore.eyebrow': 'Explorar más',
    'home.explore.title': 'Carreras, herramientas y comunidad',
    'home.community.eyebrow': 'Comunidad',
    'home.community.title': '¿Querés aparecer o sumar tu evento?',
    'home.community.desc':
      'Generá un ticket directo para promocionar tu encuentro, auto, taller o equipo, o apoyá el proyecto para seguir creciendo.',
    'home.community.ticket': 'Abrir ticket de contacto',
    'home.community.donate': 'Donar y apoyar la web',
  },
  en: {
    'nav.taller': 'Garage',
    'nav.disciplinas': 'Disciplines',
    'nav.guias': 'Guides',
    'nav.conceptos': 'Concepts',
    'nav.carreras': 'Racing',
    'nav.marcas': 'Brands',
    'nav.comunidad': 'Community',
    'nav.ranking': 'Ranking',
    'nav.contacto': 'Contact',
    'nav.donar': 'Donate',
    'hero.eyebrow': 'Street Garage · Mobile-first · 100% free',
    'hero.title.a': 'Learn cars by',
    'hero.title.hl': 'building',
    'hero.title.b': 'and testing.',
    'hero.lead':
      'Interactive mechanics, drift, F1, rally, TC, WEC, drag, driving guides and clear technical breakdowns. No sign-up required, built mobile-first.',
    'hero.cta.taller': 'Open Garage',
    'hero.cta.drift': 'Explore Drift',
    'hero.cta.donar': 'Donate',
    'home.pillars.eyebrow': 'The 4 pillars',
    'home.pillars.title': 'Where do you start?',
    'home.reads.eyebrow': 'Featured reads',
    'home.reads.title': 'Quick guides',
    'home.explore.eyebrow': 'Explore more',
    'home.explore.title': 'Racing, tools & community',
    'home.community.eyebrow': 'Community',
    'home.community.title': 'Want to feature your event or build?',
    'home.community.desc':
      'Open a direct ticket to promote your meet, car, workshop or team, or support the project to keep it growing.',
    'home.community.ticket': 'Open contact ticket',
    'home.community.donate': 'Support the project',
  },
  ja: {
    'nav.taller': 'ガレージ',
    'nav.disciplinas': '競技',
    'nav.guias': 'ガイド',
    'nav.conceptos': '基礎知識',
    'nav.carreras': 'レース',
    'nav.marcas': 'メーカー',
    'nav.comunidad': 'コミュニティ',
    'nav.ranking': 'ランキング',
    'nav.contacto': '連絡先',
    'nav.donar': '支援',
    'hero.eyebrow': 'Street Garage · モバイル対応 · 完全無料',
    'hero.title.a': 'クルマを',
    'hero.title.hl': '組んで試して',
    'hero.title.b': '学ぼう。',
    'hero.lead':
      'インタラクティブな構造学習、ドリフト、F1、ラリー、TC、WEC、ドラッグ、運転ガイド。登録不要・スマホ最適化。',
    'hero.cta.taller': 'ガレージへ',
    'hero.cta.drift': 'ドリフトを見る',
    'hero.cta.donar': '支援する',
    'home.pillars.eyebrow': '4つの柱',
    'home.pillars.title': 'どこから始める？',
    'home.reads.eyebrow': 'ピックアップ',
    'home.reads.title': 'クイック解説',
    'home.explore.eyebrow': 'さらに探す',
    'home.explore.title': 'レース・ツール・コミュニティ',
    'home.community.eyebrow': 'コミュニティ',
    'home.community.title': 'イベントや愛車を掲載しませんか？',
    'home.community.desc':
      'ミーティング・愛車・ショップの掲載依頼チケットや、サイト改善のための支援はこちらから。',
    'home.community.ticket': 'チケットを送る',
    'home.community.donate': 'プロジェクトを支援',
  },
};
