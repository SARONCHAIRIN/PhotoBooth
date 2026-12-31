import type { StripBackground } from '../types';

export const STRIP_BACKGROUNDS: StripBackground[] = [
  // Solid colors
  {
    id: 'charcoal',
    name: 'Near Black',
    category: 'solid',
    isDark: true,
    frameBorderColor: '#0b0f11',
    cellBorderColor: '#2d3a3e',
    textColor: '#f1f5f5',
    mutedTextColor: '#8ea3a6',
    swatchStyle: { background: '#111618' },
    stripStyle: { background: '#111618' },
  },
  {
    id: 'studio-teal',
    name: 'Studio Teal',
    category: 'solid',
    isDark: true,
    frameBorderColor: '#0b3c39',
    cellBorderColor: '#2d7b76',
    textColor: '#f0f7f6',
    mutedTextColor: '#9cc7c4',
    swatchStyle: { background: '#0f5c58' },
    stripStyle: { background: '#0f5c58' },
  },
  {
    id: 'chalk-ivory',
    name: 'Chalk White',
    category: 'solid',
    isDark: false,
    frameBorderColor: '#161d20',
    cellBorderColor: '#1a2326',
    textColor: '#111618',
    mutedTextColor: '#526266',
    swatchStyle: { background: '#f5f6f4' },
    stripStyle: { background: '#f5f6f4' },
  },
  {
    id: 'cool-mist',
    name: 'Cool Mist',
    category: 'solid',
    isDark: false,
    frameBorderColor: '#12191c',
    cellBorderColor: '#233236',
    textColor: '#10171a',
    mutedTextColor: '#485b60',
    swatchStyle: { background: '#c9dbdd' },
    stripStyle: { background: '#c9dbdd' },
  },
  {
    id: 'slate-blue',
    name: 'Slate Navy',
    category: 'solid',
    isDark: true,
    frameBorderColor: '#0f1722',
    cellBorderColor: '#364b61',
    textColor: '#eef3f7',
    mutedTextColor: '#99aec2',
    swatchStyle: { background: '#1c2b3a' },
    stripStyle: { background: '#1c2b3a' },
  },
  {
    id: 'dusty-rose',
    name: 'Muted Clay',
    category: 'solid',
    isDark: false,
    frameBorderColor: '#2b1f21',
    cellBorderColor: '#4a3538',
    textColor: '#22181a',
    mutedTextColor: '#694e52',
    swatchStyle: { background: '#dfd0ce' },
    stripStyle: { background: '#dfd0ce' },
  },
  {
    id: 'warm-paper',
    name: 'Warm Cream',
    category: 'solid',
    isDark: false,
    frameBorderColor: '#221f1a',
    cellBorderColor: '#38332c',
    textColor: '#1c1915',
    mutedTextColor: '#635c51',
    swatchStyle: { background: '#ebe6dc' },
    stripStyle: { background: '#ebe6dc' },
  },
  {
    id: 'deep-moss',
    name: 'Deep Pine',
    category: 'solid',
    isDark: true,
    frameBorderColor: '#0f1c18',
    cellBorderColor: '#35544a',
    textColor: '#edf5f2',
    mutedTextColor: '#96b3aa',
    swatchStyle: { background: '#1b332c' },
    stripStyle: { background: '#1b332c' },
  },

  // Patterns
  {
    id: 'teal-gradient',
    name: 'Mist Gradient',
    category: 'pattern',
    isDark: false,
    frameBorderColor: '#111618',
    cellBorderColor: '#1c272a',
    textColor: '#0f1517',
    mutedTextColor: '#3e5457',
    swatchStyle: {
      background: 'linear-gradient(170deg, #eff2f2 0%, #c6dede 52%, #8fb9bb 100%)',
    },
    stripStyle: {
      background: 'linear-gradient(170deg, #eff2f2 0%, #c6dede 52%, #8fb9bb 100%)',
    },
  },
  {
    id: 'film-sprockets',
    name: '35mm Film',
    category: 'pattern',
    isDark: true,
    frameBorderColor: '#0a0d0e',
    cellBorderColor: '#3b464a',
    textColor: '#f1f4f4',
    mutedTextColor: '#8d9b9f',
    swatchStyle: {
      background: '#14181a',
    },
    stripStyle: {
      background: '#14181a',
    },
  },
  {
    id: 'fine-stripes',
    name: 'Pinstripe',
    category: 'pattern',
    isDark: false,
    frameBorderColor: '#111618',
    cellBorderColor: '#1b2629',
    textColor: '#111618',
    mutedTextColor: '#48595c',
    swatchStyle: {
      background:
        'repeating-linear-gradient(90deg, #e5ecec 0px, #e5ecec 10px, #cfe0e1 10px, #cfe0e1 12px)',
    },
    stripStyle: {
      background:
        'repeating-linear-gradient(90deg, #e5ecec 0px, #e5ecec 14px, #c8dbdd 14px, #c8dbdd 16px)',
    },
  },
  {
    id: 'grid-paper',
    name: 'Studio Grid',
    category: 'pattern',
    isDark: false,
    frameBorderColor: '#111618',
    cellBorderColor: '#1b2528',
    textColor: '#111618',
    mutedTextColor: '#47595d',
    swatchStyle: {
      background:
        'linear-gradient(to right, rgba(15,107,102,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,107,102,0.16) 1px, transparent 1px), #eef3f3',
      backgroundSize: '12px 12px',
    },
    stripStyle: {
      background:
        'linear-gradient(to right, rgba(15,107,102,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,107,102,0.16) 1px, transparent 1px), #eef3f3',
      backgroundSize: '18px 18px',
    },
  },
  {
    id: 'polka-dot',
    name: 'Dot Matrix',
    category: 'pattern',
    isDark: true,
    frameBorderColor: '#0c1214',
    cellBorderColor: '#365454',
    textColor: '#ecf5f5',
    mutedTextColor: '#8eb1b1',
    swatchStyle: {
      background:
        'radial-gradient(rgba(162,212,210,0.34) 1.5px, transparent 1.5px), #132224',
      backgroundSize: '10px 10px',
    },
    stripStyle: {
      background:
        'radial-gradient(rgba(162,212,210,0.28) 2px, transparent 2px), #132224',
      backgroundSize: '16px 16px',
    },
  },
  {
    id: 'checker',
    name: 'Soft Check',
    category: 'pattern',
    isDark: false,
    frameBorderColor: '#111618',
    cellBorderColor: '#192225',
    textColor: '#111618',
    mutedTextColor: '#4a5a5d',
    swatchStyle: {
      background:
        'linear-gradient(45deg, #c9dada 25%, transparent 25%), linear-gradient(-45deg, #c9dada 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #c9dada 75%), linear-gradient(-45deg, transparent 75%, #c9dada 75%), #edf2f2',
      backgroundSize: '16px 16px',
    },
    stripStyle: {
      background:
        'repeating-conic-gradient(#d3e2e3 0% 25%, #eff3f3 0% 50%) 50% / 26px 26px',
    },
  },
  {
    id: 'diagonal-hatch',
    name: 'Diagonal Line',
    category: 'pattern',
    isDark: true,
    frameBorderColor: '#0c1113',
    cellBorderColor: '#2f4949',
    textColor: '#eff5f5',
    mutedTextColor: '#91a9aa',
    swatchStyle: {
      background:
        'repeating-linear-gradient(-45deg, #121c1e, #121c1e 6px, #1e3234 6px, #1e3234 8px)',
    },
    stripStyle: {
      background:
        'repeating-linear-gradient(-45deg, #121c1e, #121c1e 12px, #1f3638 12px, #1f3638 15px)',
    },
  },
  {
    id: 'night-teal',
    name: 'Deep Gradient',
    category: 'pattern',
    isDark: true,
    frameBorderColor: '#080e10',
    cellBorderColor: '#2c5a5a',
    textColor: '#eef6f6',
    mutedTextColor: '#8eb5b4',
    swatchStyle: {
      background: 'linear-gradient(170deg, #0d1416 0%, #103235 55%, #165251 100%)',
    },
    stripStyle: {
      background: 'linear-gradient(170deg, #0d1416 0%, #103235 55%, #165251 100%)',
    },
  },
];

export const DEFAULT_BACKGROUND_ID = 'charcoal';
