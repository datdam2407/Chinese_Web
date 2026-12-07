import { useState } from 'react';
import type { VocabItem } from '../../types/learning';

interface VocabIllustrationProps {
  item: VocabItem;
  size?: 'sm' | 'lg';
}

type SceneCategory =
  | 'family'
  | 'health'
  | 'drink'
  | 'shopping'
  | 'nature'
  | 'color'
  | 'school'
  | 'transport'
  | 'direction'
  | 'home'
  | 'movement'
  | 'sports'
  | 'digital'
  | 'time'
  | 'emotion'
  | 'grammar';

interface ScenePalette {
  bg: string;
  ring: string;
  primary: string;
  secondary: string;
  accent: string;
}

const SCENE_PALETTES: Record<SceneCategory, ScenePalette> = {
  family: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#D97706',
  },
  health: {
    bg: '#F0FDF4',
    ring: '#DCFCE7',
    primary: '#047857',
    secondary: '#34D399',
    accent: '#EF4444',
  },
  drink: {
    bg: '#FFFBEB',
    ring: '#FEF3C7',
    primary: '#065F46',
    secondary: '#6EE7B7',
    accent: '#D97706',
  },
  shopping: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#047857',
    secondary: '#6EE7B7',
    accent: '#F59E0B',
  },
  nature: {
    bg: '#ECFDF5',
    ring: '#A7F3D0',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#10B981',
  },
  color: {
    bg: '#F8FAFC',
    ring: '#E2E8F0',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#F43F5E',
  },
  school: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#064E3B',
    secondary: '#34D399',
    accent: '#D97706',
  },
  transport: {
    bg: '#F0FDFA',
    ring: '#CCFBF1',
    primary: '#0F766E',
    secondary: '#2DD4BF',
    accent: '#D97706',
  },
  direction: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#065F46',
    secondary: '#6EE7B7',
    accent: '#B45309',
  },
  home: {
    bg: '#F0FDFA',
    ring: '#CCFBF1',
    primary: '#047857',
    secondary: '#34D399',
    accent: '#D97706',
  },
  movement: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#EA580C',
  },
  sports: {
    bg: '#FFFBEB',
    ring: '#FEF3C7',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#D97706',
  },
  digital: {
    bg: '#F0FDFA',
    ring: '#CCFBF1',
    primary: '#0F766E',
    secondary: '#5EEAD4',
    accent: '#D97706',
  },
  time: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#064E3B',
    secondary: '#34D399',
    accent: '#D97706',
  },
  emotion: {
    bg: '#FFFBEB',
    ring: '#FEF3C7',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#D97706',
  },
  grammar: {
    bg: '#F8FAFC',
    ring: '#E2E8F0',
    primary: '#065F46',
    secondary: '#6EE7B7',
    accent: '#B45309',
  },
};

function resolveSceneCategory(item: VocabItem): SceneCategory {
  const kw = `${item.imageKeyword ?? ''} ${item.topic ?? ''} ${item.meaning}`.toLowerCase();

  if (
    kw.includes('sick') ||
    kw.includes('pain') ||
    kw.includes('doctor') ||
    kw.includes('pharmacy') ||
    kw.includes('medicine') ||
    kw.includes('body') ||
    kw.includes('hand') ||
    kw.includes('head') ||
    kw.includes('ear') ||
    kw.includes('sức khỏe')
  ) {
    return 'health';
  }
  if (
    kw.includes('grandfather') ||
    kw.includes('grandmother') ||
    kw.includes('husband') ||
    kw.includes('wife') ||
    kw.includes('boy') ||
    kw.includes('girl') ||
    kw.includes('child') ||
    kw.includes('family') ||
    kw.includes('người thân')
  ) {
    return 'family';
  }
  if (
    kw.includes('tea') ||
    kw.includes('coffee') ||
    kw.includes('milk') ||
    kw.includes('meat') ||
    kw.includes('food') ||
    kw.includes('eat') ||
    kw.includes('drink') ||
    kw.includes('cup')
  ) {
    return 'drink';
  }
  if (
    kw.includes('mall') ||
    kw.includes('shop') ||
    kw.includes('money') ||
    kw.includes('bag') ||
    kw.includes('pants') ||
    kw.includes('clothes') ||
    kw.includes('buy') ||
    kw.includes('mua sắm')
  ) {
    return 'shopping';
  }
  if (
    kw.includes('color') ||
    kw.includes('white') ||
    kw.includes('black') ||
    kw.includes('red') ||
    kw.includes('green') ||
    kw.includes('màu')
  ) {
    return 'color';
  }
  if (
    kw.includes('flower') ||
    kw.includes('bird') ||
    kw.includes('tree') ||
    kw.includes('fish') ||
    kw.includes('rain') ||
    kw.includes('sun') ||
    kw.includes('weather') ||
    kw.includes('thiên nhiên')
  ) {
    return 'nature';
  }
  if (
    kw.includes('school') ||
    kw.includes('class') ||
    kw.includes('exam') ||
    kw.includes('pen') ||
    kw.includes('book') ||
    kw.includes('notebook') ||
    kw.includes('backpack') ||
    kw.includes('teach') ||
    kw.includes('trường')
  ) {
    return 'school';
  }
  if (
    kw.includes('bus') ||
    kw.includes('subway') ||
    kw.includes('train') ||
    kw.includes('plane') ||
    kw.includes('ticket') ||
    kw.includes('hotel') ||
    kw.includes('taxi') ||
    kw.includes('travel') ||
    kw.includes('giao thông')
  ) {
    return 'transport';
  }
  if (
    kw.includes('room') ||
    kw.includes('bed') ||
    kw.includes('door') ||
    kw.includes('floor') ||
    kw.includes('house') ||
    kw.includes('nhà cửa')
  ) {
    return 'home';
  }
  if (
    kw.includes('left') ||
    kw.includes('right') ||
    kw.includes('up') ||
    kw.includes('down') ||
    kw.includes('inside') ||
    kw.includes('outside') ||
    kw.includes('direction') ||
    kw.includes('phương hướng')
  ) {
    return 'direction';
  }
  if (
    kw.includes('stairs') ||
    kw.includes('run') ||
    kw.includes('walk') ||
    kw.includes('cross') ||
    kw.includes('enter') ||
    kw.includes('exit') ||
    kw.includes('return') ||
    kw.includes('di chuyển')
  ) {
    return 'movement';
  }
  if (
    kw.includes('internet') ||
    kw.includes('online') ||
    kw.includes('laptop') ||
    kw.includes('phone')
  ) {
    return 'digital';
  }
  if (
    kw.includes('swim') ||
    kw.includes('soccer') ||
    kw.includes('football') ||
    kw.includes('basketball') ||
    kw.includes('ball') ||
    kw.includes('dance') ||
    kw.includes('paint') ||
    kw.includes('sport') ||
    kw.includes('thể thao')
  ) {
    return 'sports';
  }
  if (
    kw.includes('clock') ||
    kw.includes('week') ||
    kw.includes('calendar') ||
    kw.includes('time') ||
    kw.includes('wait') ||
    kw.includes('thời gian')
  ) {
    return 'time';
  }
  if (
    kw.includes('happy') ||
    kw.includes('laugh') ||
    kw.includes('smile') ||
    kw.includes('good') ||
    kw.includes('hope') ||
    kw.includes('sorry') ||
    kw.includes('cảm xúc')
  ) {
    return 'emotion';
  }
  return 'grammar';
}

function getColorSwatchAccent(item: VocabItem): string | null {
  const kw = `${item.imageKeyword ?? ''} ${item.hanzi}`.toLowerCase();
  if (kw.includes('red') || item.hanzi.includes('红')) return '#EF4444';
  if (kw.includes('green') || item.hanzi.includes('绿')) return '#10B981';
  if (kw.includes('black') || item.hanzi.includes('黑')) return '#1E293B';
  if (kw.includes('white') || item.hanzi.includes('白')) return '#F8FAFC';
  return null;
}

function renderFlatVectorScene(category: SceneCategory, item: VocabItem) {
  const p = SCENE_PALETTES[category];
  const colorSwatch = getColorSwatchAccent(item);

  switch (category) {
    case 'family':
      return (
        <g>
          <circle cx="92" cy="54" r="14" fill={p.secondary} />
          <path d="M68 98c0-13 11-22 24-22s24 9 24 22" fill={p.primary} />
          <circle cx="130" cy="60" r="11" fill="#6EE7B7" />
          <path d="M112 98c0-10 8-17 18-17s18 7 18 17" fill="#059669" />
          <circle cx="110" cy="70" r="8" fill={p.accent} />
          <path d="M97 98c0-8 6-13 13-13s13 5 13 13" fill="#FBBF24" />
        </g>
      );
    case 'health':
      return (
        <g>
          <rect x="74" y="42" width="72" height="58" rx="12" fill="#FFFFFF" stroke={p.primary} strokeWidth="3" />
          <path d="M98 42v-7a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v7" fill="none" stroke={p.primary} strokeWidth="3" />
          <rect x="105" y="57" width="10" height="28" rx="3" fill={p.accent} />
          <rect x="96" y="66" width="28" height="10" rx="3" fill={p.accent} />
        </g>
      );
    case 'drink':
      return (
        <g>
          <path d="M78 52h52v28c0 14-12 24-26 24s-26-10-26-24V52z" fill="#FFFFFF" stroke={p.primary} strokeWidth="3" />
          <path d="M130 58h10a9 9 0 0 1 0 18h-10" fill="none" stroke={p.primary} strokeWidth="3" />
          <path d="M84 64h40v14c0 10-9 18-20 18s-20-8-20-18V64z" fill={p.secondary} opacity="0.6" />
          <path d="M94 35c-3 5 3 8 0 13M108 32c-3 5 3 8 0 13M122 35c-3 5 3 8 0 13" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'shopping':
      return (
        <g>
          <path d="M76 48h68l-6 52H82l-6-52z" fill={p.primary} />
          <path d="M94 48v-8a16 16 0 0 1 32 0v8" fill="none" stroke={p.secondary} strokeWidth="4" strokeLinecap="round" />
          <circle cx="136" cy="84" r="14" fill={p.accent} />
          <circle cx="136" cy="84" r="7" fill="#FEF3C7" />
        </g>
      );
    case 'color':
      return (
        <g>
          <rect x="64" y="42" width="92" height="58" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="88" cy="71" r="14" fill={colorSwatch ?? '#065F46'} stroke="#94A3B8" strokeWidth="2" />
          <circle cx="114" cy="71" r="10" fill="#34D399" />
          <circle cx="134" cy="71" r="10" fill="#F59E0B" />
        </g>
      );
    case 'nature':
      return (
        <g>
          <circle cx="138" cy="44" r="12" fill="#FBBF24" />
          <path d="M56 96c16-24 38-34 62-22 18 9 32 10 46 22H56z" fill={p.secondary} />
          <path d="M88 96V64" stroke="#047857" strokeWidth="4" strokeLinecap="round" />
          <circle cx="88" cy="56" r="14" fill={p.accent} />
          <path d="M122 52c4-5 10-5 14 0" stroke={p.primary} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'school':
      return (
        <g>
          <path d="M64 46c18-6 34-4 46 4 12-8 28-10 46-4v50c-18-6-34-4-46 4-12-8-28-10-46-4V46z" fill="#FFFFFF" stroke={p.primary} strokeWidth="3" />
          <line x1="110" y1="50" x2="110" y2="100" stroke={p.primary} strokeWidth="2.5" />
          <line x1="76" y1="62" x2="98" y2="62" stroke={p.secondary} strokeWidth="3" strokeLinecap="round" />
          <line x1="76" y1="74" x2="98" y2="74" stroke={p.secondary} strokeWidth="3" strokeLinecap="round" />
          <path d="M128 34l12 12-22 22-14 2 2-14 22-22z" fill={p.accent} />
        </g>
      );
    case 'transport':
      return (
        <g>
          <rect x="66" y="42" width="88" height="48" rx="12" fill={p.primary} />
          <rect x="76" y="50" width="28" height="18" rx="4" fill="#CCFBF1" />
          <rect x="110" y="50" width="34" height="18" rx="4" fill="#CCFBF1" />
          <circle cx="84" cy="92" r="9" fill="#1E293B" />
          <circle cx="84" cy="92" r="4" fill="#94A3B8" />
          <circle cx="136" cy="92" r="9" fill="#1E293B" />
          <circle cx="136" cy="92" r="4" fill="#94A3B8" />
          <circle cx="144" cy="78" r="4" fill={p.accent} />
        </g>
      );
    case 'home':
      return (
        <g>
          <path d="M64 62L110 30l46 32v38H64V62z" fill="#FFFFFF" stroke={p.primary} strokeWidth="3" strokeLinejoin="round" />
          <path d="M56 64L110 26l54 38" fill="none" stroke={p.primary} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="98" y="68" width="24" height="32" rx="3" fill={p.secondary} />
          <circle cx="117" cy="84" r="2.5" fill="#064E3B" />
        </g>
      );
    case 'direction':
      return (
        <g>
          <line x1="110" y1="30" x2="110" y2="104" stroke={p.primary} strokeWidth="4" strokeLinecap="round" />
          <path d="M72 44h54l12 11-12 11H72V44z" fill={p.primary} />
          <path d="M148 72H94L82 83l12 11h54V72z" fill={p.secondary} />
          <circle cx="110" cy="30" r="5" fill={p.accent} />
        </g>
      );
    case 'movement':
      return (
        <g>
          <path d="M62 96h24V78h24V60h24V42h24" fill="none" stroke={p.secondary} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="94" cy="40" r="8" fill={p.primary} />
          <path d="M84 68l10-16 14 8 10-10" fill="none" stroke={p.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'sports':
      return (
        <g>
          <circle cx="110" cy="68" r="28" fill={p.accent} />
          <path d="M84 58c16 8 36 8 52 0M84 78c16-8 36-8 52 0M110 40v56" stroke="#FFFFFF" strokeWidth="3" fill="none" />
          <circle cx="110" cy="68" r="28" fill="none" stroke={p.primary} strokeWidth="3" />
        </g>
      );
    case 'digital':
      return (
        <g>
          <rect x="68" y="38" width="84" height="52" rx="8" fill="#FFFFFF" stroke={p.primary} strokeWidth="3" />
          <rect x="76" y="46" width="68" height="36" rx="4" fill="#CCFBF1" />
          <path d="M58 92h104l-8 10H66l-8-10z" fill={p.primary} />
          <circle cx="110" cy="64" r="9" fill={p.accent} />
        </g>
      );
    case 'time':
      return (
        <g>
          <circle cx="110" cy="68" r="30" fill="#FFFFFF" stroke={p.primary} strokeWidth="4" />
          <circle cx="110" cy="68" r="4" fill={p.accent} />
          <line x1="110" y1="68" x2="110" y2="47" stroke={p.primary} strokeWidth="4" strokeLinecap="round" />
          <line x1="110" y1="68" x2="127" y2="68" stroke={p.secondary} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 'emotion':
      return (
        <g>
          <circle cx="110" cy="68" r="28" fill="#FEF3C7" stroke={p.accent} strokeWidth="3" />
          <circle cx="99" cy="62" r="3.5" fill="#1E293B" />
          <circle cx="121" cy="62" r="3.5" fill="#1E293B" />
          <path d="M96 76c6 8 22 8 28 0" fill="none" stroke={p.primary} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );
    case 'grammar':
    default:
      return (
        <g>
          <rect x="62" y="44" width="42" height="48" rx="10" fill={p.primary} />
          <rect x="116" y="44" width="42" height="48" rx="10" fill={p.secondary} />
          <path d="M96 68h28m-8-8l8 8-8 8" fill="none" stroke={p.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
  }
}

export function VocabIllustration({
  item,
  size = 'lg',
}: VocabIllustrationProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const category = resolveSceneCategory(item);
  const palette = SCENE_PALETTES[category];

  const canRenderImage = Boolean(item.imageUrl && failedSrc !== item.imageUrl);

  if (canRenderImage && item.imageUrl) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-emerald-100 bg-emerald-50/50 ${
          size === 'lg' ? 'w-44 h-28 sm:w-52 sm:h-32' : 'w-16 h-12 shrink-0'
        }`}
      >
        <img
          src={item.imageUrl}
          alt={item.meaning}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(item.imageUrl ?? null)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-emerald-100/90 flex items-center justify-center ${
        size === 'lg' ? 'w-44 h-28 sm:w-52 sm:h-32' : 'w-16 h-12 shrink-0'
      }`}
      style={{ backgroundColor: palette.bg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 220 130" className="w-full h-full" focusable="false">
        <circle cx="110" cy="65" r="50" fill={palette.ring} opacity="0.7" />
        {renderFlatVectorScene(category, item)}
      </svg>
    </div>
  );
}
