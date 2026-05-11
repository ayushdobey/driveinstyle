// Site metadata
export const SITE_NAME = 'DRIVE IN STYLE';
export const SITE_DESCRIPTION =
  'Premium luxury automotive customization experience. Newly launched in 2026. Transform your ride with bespoke modifications from Jamshedpur\'s most innovative team.';
export const SITE_URL = 'https://driveinsstyle.com';
export const LOCATION = 'Jamshedpur, Jharkhand, India';
export const FOUNDED_YEAR = 2026;

// Contact information
export const CONTACT = {
  PHONE: '+91 93088 53040',
  EMAIL: 'hello@driveinsstyle.com',
  WHATSAPP: 'https://wa.me/919308853040',
  LOCATION_LINK: 'https://maps.google.com',
  PHONE_LINK: 'tel:+919308853040',
  EMAIL_LINK: 'mailto:hello@driveinsstyle.com',
};

// Social media
export const SOCIAL_MEDIA = {
  INSTAGRAM: 'https://instagram.com/driveinsstyle',
  FACEBOOK: 'https://facebook.com/driveinsstyle',
  TWITTER: 'https://twitter.com/driveinsstyle',
  YOUTUBE: 'https://youtube.com/@driveinsstyle',
};

// Navigation links
export const NAV_LINKS = [
  { label: 'Home', href: '#' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

// Services list
export const SERVICES_LIST = [
  'Car Modification',
  'Ambient Lighting',
  'Sound Systems',
  'Detailing',
  'Ceramic Coating',
  'Interior Customization',
  'Car Care Packages',
  'Installation Service',
];

// Breakpoints for responsive design
export const BREAKPOINTS = {
  MOBILE: 480,
  TABLET: 768,
  DESKTOP: 1024,
  WIDE: 1280,
};

// Z-index scale
export const Z_INDEX = {
  BACKGROUND: 1,
  CONTENT: 10,
  DROPDOWN: 20,
  FIXED: 30,
  MODAL: 40,
  TOOLTIP: 50,
};

// Animation durations (in seconds)
export const DURATIONS = {
  INSTANT: 0.1,
  QUICK: 0.3,
  NORMAL: 0.6,
  SLOW: 1,
  VERY_SLOW: 1.5,
};

// Scroll animation start positions
export const SCROLL_START = {
  TOP: 'top center',
  MIDDLE: 'center center',
  BOTTOM: 'bottom center',
  TOP_ENTER: 'top 80%',
  TOP_LEAVE: 'top 20%',
};

// Form validation
export const FORM_VALIDATION = {
  MIN_NAME: 2,
  MAX_NAME: 50,
  MIN_MESSAGE: 10,
  MAX_MESSAGE: 1000,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[\d\s\-\+\(\)]{10,}$/,
};

// API endpoints (if backend is set up)
export const API_ENDPOINTS = {
  CONTACT_FORM: '/api/contact',
  SUBSCRIBE: '/api/subscribe',
  GET_SERVICES: '/api/services',
  GET_GALLERY: '/api/gallery',
};
