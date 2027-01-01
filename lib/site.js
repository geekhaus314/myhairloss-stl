export const SITE_PHONE_DISPLAY = '(878) ADD-HAIR'
export const SITE_PHONE_TEL = '8782334247'
export const SITE_PHONE_NUMERIC = '(878) 233-4247'
export const SITE_EMAIL = 'info@myhairloss.com'
export const SITE_CONTACT_EMAIL = 'contact@myhairloss.com'
export const SITE_BOOKING_EMAIL = 'booking@myhairloss.com'
export const SITE_ADDRESS_LINE_1 = '1194 St Louis Galleria St, Suite 39'
export const SITE_ADDRESS_LINE_2 = 'St. Louis, MO 63117'
export const SITE_STREET = '1194 St Louis Galleria St, Suite 39'
export const SITE_CITY = 'St. Louis'
export const SITE_REGION = 'MO'
export const SITE_POSTAL = '63117'

// Missouri Secretary of State: Personal Image Solutions, LLC, charter LC001613369.
export const LEGAL_NAME = 'Personal Image Solutions, LLC'

export const BRAND_NAME = 'Brian Ivie Hair & Extensions'
export const BRAND_DBA = 'myhairloss.com'

// Rendered in one place on the homepage. Awaiting Brian's confirmation.
export const THEATER_CREDIT = 'I do hair for Broadway shows at the Muny and the Stifel.'

export const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/laser-therapy', label: 'Laser Therapy' },
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
]

export const BOOKING_SERVICES = [
  'Restoration Consultation (New Client)',
  'Hair System Fitting',
  'Hair System Maintenance',
  'Hair Extensions',
  'Laser Hair Therapy',
  'Cut & Style',
  'Repair & Ventilation',
  'General Inquiry',
]

export const SERVICES = [
  {
    id: 'replacement',
    title: 'Hair Replacement',
    subtitle: 'Custom molded and color matched',
    desc: 'Each hair system is molded to the head and color matched in the suite. Brian fits glue-on and tape-on units, then cuts and styles the hair so it sits with the hair you already have.',
    features: ['Custom molding', 'Color matching', 'Precision cutting', 'Glue-on and tape-on units'],
    bookService: 'Hair System Fitting',
    href: '/mens-hair-systems-st-louis',
  },
  {
    id: 'laser',
    title: 'Laser Hair Therapy',
    subtitle: 'Clinical LLLT sessions',
    desc: 'Low-level laser sessions are used for early thinning and as post-transplant care. Brian is not a doctor. Laser therapy is a cosmetic service offered in the suite.',
    features: ['Photobiomodulation', 'Scalp circulation support', 'Follicle care', 'Post-transplant support'],
    bookService: 'Laser Hair Therapy',
    href: '/laser-hair-therapy-st-louis',
  },
  {
    id: 'extensions',
    title: 'Hair Extensions',
    subtitle: 'Length and volume',
    desc: 'Extensions add length, volume, or color. Brian matches the hair and applies it so it moves with the hair you already have. Removal is done in the suite.',
    features: ['Color matching', 'Natural movement', 'Length and volume', 'Professional removal'],
    bookService: 'Hair Extensions',
    href: '/hair-extensions-st-louis-galleria',
  },
  {
    id: 'transplant',
    title: 'Transplant Consultations',
    subtitle: 'Referral and aftercare',
    desc: 'Brian is not a medical doctor and does not perform transplants. He can help you find a physician in St. Louis and plan laser support after surgery.',
    features: ['Physician referrals', 'Pre-op planning', 'Post-op laser support', 'Recovery check-ins'],
    bookService: 'Restoration Consultation (New Client)',
    href: '/book?service=Restoration%20Consultation%20(New%20Client)',
  },
]

export const NOTICE_OPTIONS = [
  {
    id: 'hairline',
    label: 'Receding hairline',
    region: 'hairline',
    serviceIds: ['replacement'],
    bookService: 'Hair System Fitting',
    visit: 'The first visit is 30 to 45 minutes. Brian looks at the hairline, matches color, and talks through a fitting plan.',
  },
  {
    id: 'crown',
    label: 'Thinning crown',
    region: 'crown',
    serviceIds: ['replacement', 'laser'],
    bookService: 'Hair System Fitting',
    visit: 'The first visit is 30 to 45 minutes. Brian checks the crown, matches color, and talks through a system, laser sessions, or both.',
  },
  {
    id: 'all-over',
    label: 'Thinning all over',
    region: 'all',
    serviceIds: ['replacement', 'laser'],
    bookService: 'Restoration Consultation (New Client)',
    visit: 'The first visit is 30 to 45 minutes. Brian looks at density across the scalp and talks through systems, laser sessions, or a physician referral.',
  },
  {
    id: 'volume',
    label: 'More length or volume',
    region: 'length',
    serviceIds: ['extensions'],
    bookService: 'Hair Extensions',
    visit: 'The first visit is 30 to 45 minutes. Brian matches color and talks through length, volume, and how the hair will be applied.',
  },
  {
    id: 'transplant',
    label: 'After a transplant',
    region: 'transplant',
    serviceIds: ['laser', 'transplant'],
    bookService: 'Laser Hair Therapy',
    visit: 'The first visit is 30 to 45 minutes. Brian reviews the transplant plan and talks through laser sessions and follow-up care. He does not perform surgery.',
  },
]

export const SERVICE_LANDING_PAGES = [
  { href: '/mens-hair-systems-st-louis', label: 'Men\'s hair systems in St. Louis' },
  { href: '/womens-hair-replacement-st-louis', label: 'Women\'s hair replacement in St. Louis' },
  { href: '/laser-hair-therapy-st-louis', label: 'Laser hair therapy in St. Louis' },
  { href: '/hair-extensions-st-louis-galleria', label: 'Hair extensions at the Galleria' },
]
