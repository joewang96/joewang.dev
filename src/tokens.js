export const COLORS = {
  // Surface fill
  // BACKGROUND is also set in index.html, which can't read these tokens
  BACKGROUND: '#0C111D',
  SURFACE: '#131A2A',
  SURFACE_HOVER: '#1B253B',

  // Text
  TEXT: '#EEF1F8',
  TEXT_SUBTLE: '#C2C9D9',
  ACCENT: '#8FB4FF',

  // Borders
  BORDER: '#29344B',
  BORDER_HOVER: '#4C6190',

  IMG_BG: '#F9F6EE',
};

export const SIZES = {
  BREAK_XL: '1160px',
  BREAK_LG: '1080px',
  BREAK_MD: '800px',
  BREAK_SM: '600px',
  BREAK_XS: '480px',

  PADDING_DESKTOP: '80px',
  PADDING_TABLET: '40px',
  PADDING_MOBILE: '20px',

  MAX_WIDTH: '640px',

  // Page sides: 40px, growing once the page is wider than 1500px plus margins
  PAGE_MARGIN: 'max(40px, calc((100vw - 1500px) / 2))',

  // Space above a section after jumping to it, leaving room for the sticky nav
  SCROLL_MARGIN: '92px',

  BORDER_RADIUS: '12px',

  // Smaller buttons need slightly less border radius to look optically similar to larger cards
  BORDER_RADIUS_SM: '8px',

  BORDER_RADIUS_FULL: '1000px',

  HERO_TOP_SPACE: '80px',
};

export const FONTS = {
  SANS: "'Instrument Sans', Helvetica Neue, Helvetica, sans-serif",
  SERIF: "'Instrument Serif', 'Georgia', 'Palatino', serif",
  MONO: "'DM Mono', monospace",
};

export const FONT_WEIGHT = {
  BOLD: 700,
  DEFAULT: 400,
  SEMIBOLD: 600,
};

export const LINE_HEIGHT = {
  PARAGRAPH: 1.6,
  HEADING: 1.15,
};

export const FONT_SIZE = {
  TITLE: '60px',
  SUBTITLE: '44px',
  SECTION_HEAD: '48px',
  BODY: '18px',
  SM: '16px',
  XS: '14px',
};

export const PATHS = {
  WORK: '/#work',
  RESUME: '/Joseph_Wang_Resume.pdf',
  WORKFLOW_PLAN: '/workflow-plan-mode',
  RUN_AGENT: '/run-agent-action',
  THIRD_PARTY_TRIGGER: '/third-party-triggers',
  ACTION_BUILDER: '/action-builder',
};
