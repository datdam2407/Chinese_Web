import { useState } from 'react';
import type { VocabItem } from '../../types/learning';
import {
  resolveSceneInfo,
  type ResolvedSceneInfo,
  type SceneCategory,
} from './vocabSceneMatcher';

interface VocabIllustrationProps {
  item: VocabItem;
  size?: 'sm' | 'lg';
}

interface ScenePalette {
  bg: string;
  ring: string;
  primary: string;
  secondary: string;
  accent: string;
}

const SCENE_PALETTES: Record<SceneCategory, ScenePalette> = {
  number: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#D97706',
  },
  color: {
    bg: '#F8FAFC',
    ring: '#E2E8F0',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#F43F5E',
  },
  weather: {
    bg: '#F0F9FF',
    ring: '#E0F2FE',
    primary: '#0369A1',
    secondary: '#38BDF8',
    accent: '#F59E0B',
  },
  animal: {
    bg: '#FFFBEB',
    ring: '#FEF3C7',
    primary: '#92400E',
    secondary: '#FBBF24',
    accent: '#059669',
  },
  plant: {
    bg: '#ECFDF5',
    ring: '#A7F3D0',
    primary: '#065F46',
    secondary: '#10B981',
    accent: '#F59E0B',
  },
  landscape: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#047857',
    secondary: '#34D399',
    accent: '#FBBF24',
  },
  food: {
    bg: '#FFFBEB',
    ring: '#FEF3C7',
    primary: '#B45309',
    secondary: '#FBBF24',
    accent: '#065F46',
  },
  fruit: {
    bg: '#FEF2F2',
    ring: '#FEE2E2',
    primary: '#DC2626',
    secondary: '#FB7185',
    accent: '#10B981',
  },
  drink: {
    bg: '#FFFBEB',
    ring: '#FEF3C7',
    primary: '#065F46',
    secondary: '#6EE7B7',
    accent: '#D97706',
  },
  family: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#D97706',
  },
  people: {
    bg: '#F0FDFA',
    ring: '#CCFBF1',
    primary: '#0F766E',
    secondary: '#2DD4BF',
    accent: '#D97706',
  },
  love: {
    bg: '#FFF1F2',
    ring: '#FFE4E6',
    primary: '#E11D48',
    secondary: '#FB7185',
    accent: '#F59E0B',
  },
  emotion_pos: {
    bg: '#FFFBEB',
    ring: '#FEF3C7',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#D97706',
  },
  emotion_neg: {
    bg: '#F1F5F9',
    ring: '#E2E8F0',
    primary: '#334155',
    secondary: '#94A3B8',
    accent: '#0284C7',
  },
  health: {
    bg: '#F0FDF4',
    ring: '#DCFCE7',
    primary: '#047857',
    secondary: '#34D399',
    accent: '#EF4444',
  },
  body: {
    bg: '#F0FDF4',
    ring: '#DCFCE7',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#E11D48',
  },
  money: {
    bg: '#FFFBEB',
    ring: '#FEF3C7',
    primary: '#B45309',
    secondary: '#F59E0B',
    accent: '#047857',
  },
  shopping: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#047857',
    secondary: '#6EE7B7',
    accent: '#F59E0B',
  },
  clothing: {
    bg: '#F0FDFA',
    ring: '#CCFBF1',
    primary: '#0F766E',
    secondary: '#5EEAD4',
    accent: '#D97706',
  },
  home: {
    bg: '#F0FDFA',
    ring: '#CCFBF1',
    primary: '#047857',
    secondary: '#34D399',
    accent: '#D97706',
  },
  school: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#064E3B',
    secondary: '#34D399',
    accent: '#D97706',
  },
  work: {
    bg: '#F8FAFC',
    ring: '#E2E8F0',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#B45309',
  },
  transport: {
    bg: '#F0FDFA',
    ring: '#CCFBF1',
    primary: '#0F766E',
    secondary: '#2DD4BF',
    accent: '#D97706',
  },
  travel: {
    bg: '#F0F9FF',
    ring: '#E0F2FE',
    primary: '#0F766E',
    secondary: '#38BDF8',
    accent: '#D97706',
  },
  direction: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#065F46',
    secondary: '#6EE7B7',
    accent: '#B45309',
  },
  time: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#064E3B',
    secondary: '#34D399',
    accent: '#D97706',
  },
  sports: {
    bg: '#FFFBEB',
    ring: '#FEF3C7',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#D97706',
  },
  music_art: {
    bg: '#FAF5FF',
    ring: '#F3E8FF',
    primary: '#6B21A8',
    secondary: '#C084FC',
    accent: '#D97706',
  },
  digital: {
    bg: '#F0FDFA',
    ring: '#CCFBF1',
    primary: '#0F766E',
    secondary: '#5EEAD4',
    accent: '#D97706',
  },
  communication: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#D97706',
  },
  law: {
    bg: '#F8FAFC',
    ring: '#E2E8F0',
    primary: '#1E293B',
    secondary: '#0F766E',
    accent: '#D97706',
  },
  science: {
    bg: '#F0FDFA',
    ring: '#CCFBF1',
    primary: '#0F766E',
    secondary: '#34D399',
    accent: '#D97706',
  },
  action: {
    bg: '#ECFDF5',
    ring: '#D1FAE5',
    primary: '#065F46',
    secondary: '#34D399',
    accent: '#EA580C',
  },
  quality: {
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

function renderFlatVectorScene(scene: ResolvedSceneInfo) {
  const p = SCENE_PALETTES[scene.category];

  switch (scene.category) {
    case 'number': {
      const token = scene.numberToken ?? '123';
      const fontSize = token.length >= 4 ? 22 : token.length === 3 ? 26 : 36;
      return (
        <g>
          <rect
            x="66"
            y="26"
            width="88"
            height="72"
            rx="16"
            fill="#FFFFFF"
            stroke={p.primary}
            strokeWidth="3"
          />
          <rect x="74" y="34" width="72" height="56" rx="10" fill={p.ring} />
          <text
            x="110"
            y="72"
            textAnchor="middle"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontWeight="800"
            fontSize={fontSize}
            fill={p.primary}
          >
            {token}
          </text>
          <circle cx="152" cy="30" r="9" fill={p.accent} />
          <path
            d="M148 30h8M152 26v8"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      );
    }

    case 'color': {
      const swatch = scene.colorHex ?? '#059669';
      return (
        <g>
          <path
            d="M66 64c0-22 20-38 46-38 24 0 42 13 42 30 0 11-7 17-16 17h-7c-5 0-8 4-8 8 0 7-4 13-13 13-24 0-44-12-44-30z"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="2.5"
          />
          <circle
            cx="96"
            cy="58"
            r="14"
            fill={swatch}
            stroke="#64748B"
            strokeWidth="2"
          />
          <circle cx="122" cy="44" r="7" fill="#34D399" />
          <circle cx="138" cy="56" r="7" fill="#F59E0B" />
          <circle cx="114" cy="76" r="5" fill="#CBD5E1" />
        </g>
      );
    }

    case 'weather':
      if (scene.subVariant === 'rain') {
        return (
          <g>
            <path
              d="M78 68h62a16 16 0 0 0 2-32 22 22 0 0 0-42-5 15 15 0 0 0-22 13 13 13 0 0 0 0 24z"
              fill="#FFFFFF"
              stroke={p.primary}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <line x1="88" y1="78" x2="82" y2="94" stroke={p.secondary} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="108" y1="78" x2="102" y2="96" stroke={p.primary} strokeWidth="3.5" strokeLinecap="round" />
            <line x1="128" y1="78" x2="122" y2="94" stroke={p.secondary} strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      }
      if (scene.subVariant === 'snow') {
        return (
          <g>
            <path
              d="M78 66h62a15 15 0 0 0 2-30 21 21 0 0 0-40-5 15 15 0 0 0-24 12 12 12 0 0 0 0 23z"
              fill="#FFFFFF"
              stroke={p.primary}
              strokeWidth="3"
            />
            <circle cx="88" cy="82" r="4" fill={p.secondary} />
            <circle cx="110" cy="88" r="4.5" fill={p.primary} />
            <circle cx="132" cy="82" r="4" fill={p.secondary} />
            <circle cx="99" cy="95" r="3" fill={p.secondary} />
            <circle cx="121" cy="95" r="3" fill={p.secondary} />
          </g>
        );
      }
      return (
        <g>
          <circle cx="94" cy="48" r="16" fill={p.accent} />
          <path
            d="M94 24v5M94 67v5M70 48h5M113 48h5M77 31l3.5 3.5M107.5 61.5l3.5 3.5M111 31l-3.5 3.5"
            stroke={p.accent}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M94 84h50a14 14 0 0 0 2-28 19 19 0 0 0-36-4 13 13 0 0 0-16 12 11 11 0 0 0 0 20z"
            fill="#FFFFFF"
            stroke={p.primary}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'animal':
      return (
        <g>
          <path
            d="M84 48L78 28l18 12h28l18-12-6 20c5 6 7 13 7 21 0 17-15 28-33 28S77 86 77 69c0-8 2-15 7-21z"
            fill="#FFFFFF"
            stroke={p.primary}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="97" cy="64" r="4" fill={p.primary} />
          <circle cx="123" cy="64" r="4" fill={p.primary} />
          <path d="M106 72h8l-4 5z" fill={p.accent} />
          <path d="M98 81c4 4 8 4 12 0 4 4 8 4 12 0" fill="none" stroke={p.primary} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M64 68h14M66 76h12M142 68h14M142 76h12" stroke={p.secondary} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'plant':
      return (
        <g>
          <path d="M110 96V56" stroke={p.primary} strokeWidth="4" strokeLinecap="round" />
          <path
            d="M110 68c-18-2-28-14-26-26 14 0 26 9 26 26z"
            fill={p.secondary}
          />
          <path
            d="M110 60c18-2 28-14 26-26-14 0-26 9-26 26z"
            fill={p.primary}
          />
          <circle cx="110" cy="40" r="10" fill={p.accent} />
          <circle cx="110" cy="40" r="4.5" fill="#FEF3C7" />
          <path d="M84 96h52" stroke={p.primary} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'landscape':
      return (
        <g>
          <circle cx="144" cy="38" r="11" fill={p.accent} />
          <path d="M56 92L94 42l32 50H56z" fill={p.primary} />
          <path d="M98 92l28-36 38 36H98z" fill={p.secondary} />
          <path d="M85 54l9-12 9 12-4-2-5 4-5-4z" fill="#FFFFFF" />
          <path d="M56 96c18-5 36 5 54 0s36 5 54 0" fill="none" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'food':
      return (
        <g>
          <path
            d="M72 62h76v4c0 18-16 30-38 30S72 84 72 66v-4z"
            fill="#FFFFFF"
            stroke={p.primary}
            strokeWidth="3"
          />
          <path d="M90 96h40" stroke={p.primary} strokeWidth="4" strokeLinecap="round" />
          <path d="M80 62c4-11 16-16 30-16s26 5 30 16" fill={p.secondary} opacity="0.7" />
          <line x1="118" y1="30" x2="148" y2="54" stroke={p.accent} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="126" y1="26" x2="152" y2="48" stroke={p.accent} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M92 32c-2 5 3 8 0 12M106 28c-2 5 3 8 0 12" fill="none" stroke={p.primary} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'fruit':
      return (
        <g>
          <path
            d="M110 46c-12-8-30-2-30 18 0 18 14 32 24 32 4 0 6-2 6-2s2 2 6 2c10 0 24-14 24-32 0-20-18-26-30-18z"
            fill={p.primary}
          />
          <path d="M110 46c0-10 4-16 10-18" fill="none" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M112 36c10-10 22-8 24 0-10 6-18 6-24 0z" fill={p.accent} />
          <ellipse cx="94" cy="60" rx="5" ry="9" fill="#FFFFFF" opacity="0.35" transform="rotate(-18 94 60)" />
        </g>
      );

    case 'drink':
      return (
        <g>
          <path
            d="M78 48h52v26c0 14-12 24-26 24s-26-10-26-24V48z"
            fill="#FFFFFF"
            stroke={p.primary}
            strokeWidth="3"
          />
          <path d="M130 54h10a9 9 0 0 1 0 18h-10" fill="none" stroke={p.primary} strokeWidth="3" />
          <path d="M84 60h40v12c0 10-9 18-20 18s-20-8-20-18V60z" fill={p.secondary} opacity="0.7" />
          <path d="M94 30c-3 5 3 8 0 12M108 26c-3 5 3 8 0 12M122 30c-3 5 3 8 0 12" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'family':
      return (
        <g>
          <circle cx="90" cy="48" r="13" fill={p.secondary} />
          <path d="M68 92c0-13 10-22 22-22s22 9 22 22" fill={p.primary} />
          <circle cx="132" cy="54" r="11" fill="#6EE7B7" />
          <path d="M114 92c0-10 8-17 18-17s18 7 18 17" fill="#059669" />
          <circle cx="111" cy="64" r="8" fill={p.accent} />
          <path d="M98 92c0-8 6-13 13-13s13 5 13 13" fill="#FBBF24" />
        </g>
      );

    case 'people':
      return (
        <g>
          <circle cx="110" cy="46" r="16" fill={p.secondary} stroke={p.primary} strokeWidth="3" />
          <path
            d="M78 94c2-18 15-28 32-28s30 10 32 28H78z"
            fill={p.primary}
          />
          <path d="M104 66l6 10 6-10" fill={p.accent} />
        </g>
      );

    case 'love':
      return (
        <g>
          <path
            d="M110 92C84 74 74 60 74 47a18 18 0 0 1 36-4 18 18 0 0 1 36 4c0 13-10 27-36 45z"
            fill={p.primary}
          />
          <path
            d="M88 45a8 8 0 0 1 10-6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="148" cy="36" r="5" fill={p.accent} />
          <circle cx="72" cy="34" r="3.5" fill={p.secondary} />
        </g>
      );

    case 'emotion_pos':
      return (
        <g>
          <circle cx="110" cy="62" r="28" fill="#FEF3C7" stroke={p.accent} strokeWidth="3" />
          <circle cx="99" cy="56" r="3.5" fill="#1E293B" />
          <circle cx="121" cy="56" r="3.5" fill="#1E293B" />
          <path d="M95 70c6 9 24 9 30 0" fill="none" stroke={p.primary} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M144 36l3-7 3 7 7 3-7 3-3 7-3-7-7-3z" fill={p.secondary} />
        </g>
      );

    case 'emotion_neg':
      return (
        <g>
          <circle cx="110" cy="62" r="28" fill="#FFFFFF" stroke={p.primary} strokeWidth="3" />
          <path d="M94 50l10 4M126 50l-10 4" stroke={p.primary} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="99" cy="59" r="3" fill={p.primary} />
          <circle cx="121" cy="59" r="3" fill={p.primary} />
          <path d="M97 76c6-7 20-7 26 0" fill="none" stroke={p.primary} strokeWidth="3" strokeLinecap="round" />
          <path d="M134 62c0 4 4 7 4 10a4 4 0 1 1-8 0c0-3 4-6 4-10z" fill={p.accent} />
        </g>
      );

    case 'health':
      return (
        <g>
          <rect x="74" y="38" width="72" height="56" rx="12" fill="#FFFFFF" stroke={p.primary} strokeWidth="3" />
          <path d="M98 38v-7a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v7" fill="none" stroke={p.primary} strokeWidth="3" />
          <rect x="105" y="52" width="10" height="28" rx="3" fill={p.accent} />
          <rect x="96" y="61" width="28" height="10" rx="3" fill={p.accent} />
        </g>
      );

    case 'body':
      return (
        <g>
          <circle cx="92" cy="36" r="10" fill={p.primary} />
          <path d="M92 48v24M76 56h32M92 72l-10 22M92 72l10 22" stroke={p.primary} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="116" y="42" width="40" height="36" rx="8" fill="#FFFFFF" stroke={p.secondary} strokeWidth="2.5" />
          <path d="M122 60h8l4-10 6 18 4-8h6" fill="none" stroke={p.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'money':
      return (
        <g>
          <circle cx="98" cy="64" r="24" fill={p.secondary} stroke={p.primary} strokeWidth="3" />
          <circle cx="98" cy="64" r="16" fill="#FEF3C7" />
          <text
            x="98"
            y="71"
            textAnchor="middle"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="20"
            fill={p.primary}
          >
            ¥
          </text>
          <path d="M124 80l14-16 10 8 14-20" fill="none" stroke={p.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M152 52h10v10" fill="none" stroke={p.accent} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'shopping':
      return (
        <g>
          <path d="M76 44h68l-6 50H82l-6-50z" fill={p.primary} />
          <path d="M94 44v-8a16 16 0 0 1 32 0v8" fill="none" stroke={p.secondary} strokeWidth="4" strokeLinecap="round" />
          <circle cx="136" cy="80" r="13" fill={p.accent} />
          <circle cx="136" cy="80" r="6" fill="#FEF3C7" />
        </g>
      );

    case 'clothing':
      return (
        <g>
          <path
            d="M84 36l14-6c4 6 20 6 24 0l14 6 14 16-12 10-8-8v38H90V54l-8 8-12-10 14-16z"
            fill="#FFFFFF"
            stroke={p.primary}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M98 30c4 8 20 8 24 0" fill="none" stroke={p.accent} strokeWidth="3" />
          <rect x="100" y="54" width="20" height="14" rx="3" fill={p.secondary} opacity="0.6" />
        </g>
      );

    case 'home':
      return (
        <g>
          <path d="M64 58L110 26l46 32v36H64V58z" fill="#FFFFFF" stroke={p.primary} strokeWidth="3" strokeLinejoin="round" />
          <path d="M56 60L110 22l54 38" fill="none" stroke={p.primary} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="98" y="64" width="24" height="30" rx="3" fill={p.secondary} />
          <circle cx="117" cy="79" r="2.5" fill="#064E3B" />
        </g>
      );

    case 'school':
      return (
        <g>
          <path d="M64 42c18-6 34-4 46 4 12-8 28-10 46-4v48c-18-6-34-4-46 4-12-8-28-10-46-4V42z" fill="#FFFFFF" stroke={p.primary} strokeWidth="3" />
          <line x1="110" y1="46" x2="110" y2="94" stroke={p.primary} strokeWidth="2.5" />
          <line x1="76" y1="58" x2="98" y2="58" stroke={p.secondary} strokeWidth="3" strokeLinecap="round" />
          <line x1="76" y1="70" x2="98" y2="70" stroke={p.secondary} strokeWidth="3" strokeLinecap="round" />
          <path d="M128 30l12 12-22 22-14 2 2-14 22-22z" fill={p.accent} />
        </g>
      );

    case 'work':
      return (
        <g>
          <rect x="68" y="42" width="84" height="52" rx="10" fill={p.primary} />
          <path d="M94 42v-8a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v8" fill="none" stroke={p.primary} strokeWidth="3.5" />
          <path d="M68 62h84" stroke={p.secondary} strokeWidth="3" />
          <rect x="102" y="56" width="16" height="12" rx="3" fill={p.accent} />
        </g>
      );

    case 'transport':
      if (scene.subVariant === 'plane') {
        return (
          <g>
            <path
              d="M66 64l36-8 16-24 10 2-6 20 26-4 8 6-8 6-26-2 6 20-10 2-16-22-36-4z"
              fill={p.primary}
              stroke={p.primary}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M64 88h92" stroke={p.secondary} strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />
          </g>
        );
      }
      return (
        <g>
          <rect x="66" y="38" width="88" height="46" rx="12" fill={p.primary} />
          <rect x="76" y="46" width="28" height="18" rx="4" fill="#CCFBF1" />
          <rect x="110" y="46" width="34" height="18" rx="4" fill="#CCFBF1" />
          <circle cx="84" cy="86" r="9" fill="#1E293B" />
          <circle cx="84" cy="86" r="4" fill="#94A3B8" />
          <circle cx="136" cy="86" r="9" fill="#1E293B" />
          <circle cx="136" cy="86" r="4" fill="#94A3B8" />
          <circle cx="144" cy="72" r="4" fill={p.accent} />
        </g>
      );

    case 'travel':
      return (
        <g>
          <rect x="78" y="40" width="54" height="54" rx="10" fill={p.primary} />
          <path d="M96 40v-9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v9" fill="none" stroke={p.primary} strokeWidth="3.5" />
          <line x1="94" y1="40" x2="94" y2="94" stroke={p.secondary} strokeWidth="3" />
          <line x1="116" y1="40" x2="116" y2="94" stroke={p.secondary} strokeWidth="3" />
          <path d="M144 46a12 12 0 1 0-14 12l7 14 7-14a12 12 0 0 0 0-12z" fill={p.accent} />
          <circle cx="137" cy="48" r="4" fill="#FFFFFF" />
        </g>
      );

    case 'direction':
      return (
        <g>
          <line x1="110" y1="26" x2="110" y2="96" stroke={p.primary} strokeWidth="4" strokeLinecap="round" />
          <path d="M72 40h54l12 11-12 11H72V40z" fill={p.primary} />
          <path d="M148 66H94L82 77l12 11h54V66z" fill={p.secondary} />
          <circle cx="110" cy="26" r="5" fill={p.accent} />
        </g>
      );

    case 'time':
      return (
        <g>
          <circle cx="110" cy="62" r="29" fill="#FFFFFF" stroke={p.primary} strokeWidth="4" />
          <circle cx="110" cy="62" r="4" fill={p.accent} />
          <line x1="110" y1="62" x2="110" y2="42" stroke={p.primary} strokeWidth="4" strokeLinecap="round" />
          <line x1="110" y1="62" x2="127" y2="62" stroke={p.secondary} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'sports':
      return (
        <g>
          <circle cx="110" cy="62" r="27" fill={p.accent} />
          <path d="M84 52c16 8 36 8 52 0M84 72c16-8 36-8 52 0M110 35v54" stroke="#FFFFFF" strokeWidth="3" fill="none" />
          <circle cx="110" cy="62" r="27" fill="none" stroke={p.primary} strokeWidth="3" />
        </g>
      );

    case 'music_art':
      return (
        <g>
          <path d="M96 76V38l38-8v38" fill="none" stroke={p.primary} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M96 48l38-8" stroke={p.secondary} strokeWidth="4" />
          <ellipse cx="88" cy="78" rx="10" ry="7.5" fill={p.primary} />
          <ellipse cx="126" cy="70" rx="10" ry="7.5" fill={p.accent} />
        </g>
      );

    case 'digital':
      return (
        <g>
          <rect x="68" y="34" width="84" height="50" rx="8" fill="#FFFFFF" stroke={p.primary} strokeWidth="3" />
          <rect x="76" y="42" width="68" height="34" rx="4" fill="#CCFBF1" />
          <path d="M58 86h104l-8 10H66l-8-10z" fill={p.primary} />
          <circle cx="110" cy="59" r="8" fill={p.accent} />
        </g>
      );

    case 'communication':
      return (
        <g>
          <path
            d="M66 36h56a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H88l-14 10V74h-8a8 8 0 0 1-8-8V44a8 8 0 0 1 8-8z"
            fill={p.primary}
          />
          <path
            d="M104 54h46a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8h-6v10l-14-10h-26a8 8 0 0 1-8-8V62a8 8 0 0 1 8-8z"
            fill="#FFFFFF"
            stroke={p.secondary}
            strokeWidth="3"
          />
          <circle cx="118" cy="71" r="3" fill={p.accent} />
          <circle cx="128" cy="71" r="3" fill={p.accent} />
          <circle cx="138" cy="71" r="3" fill={p.accent} />
        </g>
      );

    case 'law':
      return (
        <g>
          <line x1="110" y1="28" x2="110" y2="90" stroke={p.primary} strokeWidth="4" strokeLinecap="round" />
          <line x1="86" y1="90" x2="134" y2="90" stroke={p.primary} strokeWidth="4.5" strokeLinecap="round" />
          <line x1="74" y1="42" x2="146" y2="42" stroke={p.primary} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M78 42l-10 24h20L78 42zM142 42l-10 24h20l-10-24z" fill="none" stroke={p.secondary} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M66 66c0 8 24 8 24 0H66zM130 66c0 8 24 8 24 0h-24z" fill={p.accent} />
        </g>
      );

    case 'science':
      return (
        <g>
          <path
            d="M100 30h20v16l20 36a8 8 0 0 1-7 12H87a8 8 0 0 1-7-12l20-36V30z"
            fill="#FFFFFF"
            stroke={p.primary}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <line x1="94" y1="30" x2="126" y2="30" stroke={p.primary} strokeWidth="4" strokeLinecap="round" />
          <path d="M90 74h40l7 12a4 4 0 0 1-3 6H86a4 4 0 0 1-3-6l7-12z" fill={p.secondary} />
          <circle cx="106" cy="64" r="3.5" fill={p.accent} />
          <circle cx="118" cy="56" r="2.5" fill={p.accent} />
        </g>
      );

    case 'action':
      return (
        <g>
          <path d="M62 90h24V74h24V58h24V42h24" fill="none" stroke={p.secondary} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="94" cy="36" r="8" fill={p.primary} />
          <path d="M84 64l10-16 14 8 10-10" fill="none" stroke={p.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'quality':
      return (
        <g>
          <path
            d="M84 44h52l14 18-40 34-40-34 14-18z"
            fill="#FFFFFF"
            stroke={p.primary}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M70 62h80M96 44l-8 18 22 34 22-34-8-18" fill="none" stroke={p.secondary} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M148 30l3-7 3 7 7 3-7 3-3 7-3-7-7-3z" fill={p.accent} />
        </g>
      );

    case 'grammar':
    default:
      return (
        <g>
          <rect x="62" y="40" width="42" height="46" rx="10" fill={p.primary} />
          <rect x="116" y="40" width="42" height="46" rx="10" fill={p.secondary} />
          <path d="M96 63h28m-8-8l8 8-8 8" fill="none" stroke={p.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
  }
}

export function VocabIllustration({
  item,
  size = 'lg',
}: VocabIllustrationProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const scene = resolveSceneInfo(item);
  const palette = SCENE_PALETTES[scene.category];

  const canRenderImage = Boolean(item.imageUrl && failedSrc !== item.imageUrl);

  if (canRenderImage && item.imageUrl) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-emerald-100 bg-emerald-50/50 ${
          size === 'lg' ? 'w-48 h-32 sm:w-56 sm:h-36' : 'w-16 h-12 shrink-0'
        }`}
      >
        <img
          src={item.imageUrl}
          alt={`Minh họa từ ${item.hanzi} (${item.pinyin}): ${item.meaning}`}
          width={size === 'lg' ? 224 : 64}
          height={size === 'lg' ? 144 : 48}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(item.imageUrl ?? null)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-emerald-100/90 flex flex-col items-center justify-center ${
        size === 'lg' ? 'w-48 h-32 sm:w-56 sm:h-36 pb-1' : 'w-16 h-12 shrink-0'
      }`}
      style={{ backgroundColor: palette.bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 120"
        className={size === 'lg' ? 'w-full h-24 sm:h-28' : 'w-full h-full'}
        focusable="false"
      >
        <circle cx="110" cy="60" r="46" fill={palette.ring} opacity="0.75" />
        {renderFlatVectorScene(scene)}
      </svg>
      {size === 'lg' && (
        <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-slate-200/80 text-[11px] font-semibold text-slate-700 leading-tight truncate max-w-[90%]">
          {scene.labelVi}
        </span>
      )}
    </div>
  );
}
