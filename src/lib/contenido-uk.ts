/**
 * FINAL COPY — dinvbox.co.uk (Dinvbox Web UK)
 * All site copy in British English.
 */

// ─── Globe hero ───
export const HERO_GLOBE = {
  lead: 'Stop waiting: issue, receive, record. Close the month without spreadsheets.',
  tail: 'We have been invoicing electronically since 2009, before it was mandatory. For VAT-registered businesses and small companies.',
  ask: 'Ready to see your numbers clearly?',
  question: 'Ready?',
  greeting: 'Welcome',
  h1Hidden: 'Dinvbox',
  title: 'Dinvbox',
} as const;

// ─── Offices strip ───
export const OFFICES = [
  { id: 'mx', name: 'Mexico', lat: 23.6, lon: -102.5 },
  { id: 'es', name: 'Spain', lat: 40.3, lon: -3.7 },
  { id: 'nl', name: 'Netherlands', lat: 52.2, lon: 5.5 },
  { id: 'do', name: 'Dominican Republic', lat: 18.8, lon: -70.2 },
  { id: 'uk', name: 'London', lat: 51.5074, lon: -0.1278, href: 'https://app.dinvbox.co.uk' },
  { id: 'lu', name: 'Luxembourg', lat: 49.8, lon: 6.1 },
] as const;

export const COPYRIGHT = '© Dinvbox Copyright 2026. All rights reserved';

// ─── Nav ───
export const NAV = [
  { label: 'Invoicing', href: '#invoicing' },
  { label: 'ERP', href: '#erp' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Account', href: '#account' },
  { label: 'Contact', href: '#contact' },
] as const;

export const LINKS = {
  createAccount: 'https://app.dinvbox.co.uk',
  logIn: 'https://app.dinvbox.co.uk',
  discover: '#invoicing',
} as const;

// ─── Site hero (after the globe) ───
export const HERO = {
  kicker: 'E-invoicing and ERP for the United Kingdom',
  rotatingWord: ['Issue', 'Receive', 'Record', 'Close'] as const,
  titleRest: 'the month without spreadsheets.',
  intro: HERO_GLOBE.lead,
  closing: HERO_GLOBE.tail,
  cta: 'Create your account',
  ctaSecondary: 'Find out more',
  note: HERO_GLOBE.ask,
} as const;

export const LABELS = {
  folio: '01',
  section: 'INV',
  office: 'London, UK',
  status: 'MTD for VAT ready',
} as const;

// ─── Section 2: E-invoicing ───
export const INVOICING = {
  kicker: 'E-invoicing',
  title: 'The status of every invoice, always in sight.',
  blocks: [
    {
      title: 'Issue and forget.',
      text: 'If it is rejected, correct and resend. No duplicates.',
    },
    {
      title: 'Supplier invoices arrive on their own.',
      text: 'Already recorded, no emails.',
    },
    {
      title: 'You always know where every invoice is.',
      text: 'Tracking + dashboard.',
    },
    {
      title: 'Tax details in one place.',
      text: 'VAT number, company number and Companies House details. Auto-registered webhook.',
    },
  ] as const,
} as const;

// ─── Section 3: The full ERP ───
export const ERP = {
  kicker: 'The full ERP',
  title: 'Not just invoices. Your whole company, in one place.',
  groups: [
    {
      title: 'Sales',
      points: ['Invoices, quotes, pro formas', 'Price lists in GBP', 'Automatic numbering'],
    },
    {
      title: 'Purchases',
      points: ['Supplier invoices are recorded automatically'],
    },
    {
      title: 'Accounting',
      points: ['Automatic ledger', 'Automatic tax year'],
    },
    {
      title: 'VAT',
      points: ['20/5/0%, exempt, reverse charge', 'Ready-made tax codes'],
    },
    {
      title: 'More',
      points: ['Perpetual inventory', 'Team with 4 roles'],
    },
  ] as const,
} as const;

// ─── Section 4: Your SaaS account ───
export const SAAS = {
  kicker: 'Your SaaS account',
  title: 'Your ERP, ready in a few minutes.',
  points: [
    'Automatic setup with VAT number and company number',
    'Server and DB per customer in the UK',
    'Online payment',
    'No automatic deletion',
    'status.dinvbox.co.uk',
  ] as const,
} as const;

// ─── Section 5: Closing ───
export const CLOSING = {
  title: 'Your next invoice starts here.',
  text: 'Create your account: a VAT number and a company number are enough.',
  cta: 'Create your account',
} as const;

// ─── FAQ ───
export const FAQ = {
  title: 'Frequently asked questions',
  items: [
    {
      q: 'Do I need a card to get started?',
      a: 'No. You create your account and start right away. You only pay if you choose a paid plan.',
    },
    {
      q: 'How long does it take to get my ERP?',
      a: 'A few minutes: a VAT number and a company number are enough and the site is created automatically.',
    },
    {
      q: 'Is my data safe?',
      a: 'Yes. Server and database per customer in the UK, UK GDPR by design and no automatic deletion.',
    },
  ] as const,
};

// ─── Footer ───
export const FOOTER = {
  description: 'E-invoicing and ERP for the United Kingdom.',
  motto: 'Invoicing electronically since 2009, before it was mandatory.',
  columns: [
    {
      title: 'Invoicing',
      note: 'PEPPOL · MTD for VAT',
      links: [
        { label: 'E-invoicing', href: '#invoicing' },
        { label: 'Invoice status', href: '#invoicing' },
        { label: 'Compliant storage', href: '#invoicing' },
        { label: 'Purchase invoices', href: '#invoicing' },
      ],
    },
    {
      title: 'ERP',
      note: 'Sales · Purchases · Accounting',
      links: [
        { label: 'Sales', href: '#erp' },
        { label: 'Purchases', href: '#erp' },
        { label: 'Accounting', href: '#erp' },
        { label: 'Payment reminders', href: '#erp' },
      ],
    },
    {
      title: 'Account',
      note: 'SaaS',
      links: [
        { label: 'Create account', href: 'https://app.dinvbox.co.uk/register' },
        { label: 'Log in', href: 'https://app.dinvbox.co.uk/login' },
        { label: 'Plans and pricing', href: '#pricing' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About us', href: '#account' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Terms of service', href: '/legal#terms' },
        { label: 'Privacy (UK GDPR)', href: '/legal#privacy' },
        { label: 'Cookies', href: '/legal#cookie' },
        { label: 'Cancellation and refund', href: '/legal#withdrawal' },
        { label: 'Legal notice', href: '/legal#notice' },
      ],
    },
  ] as const,
  address: '124 City Road, London, United Kingdom, EC1V 2NX',
  email: 'contact@dinvbox.co.uk',
  phone: '+44 20 7946 0958',
  // Legal identity line: in the UK the provider's company name, company number
  // and registered office must be published (Companies House; Electronic Commerce
  // (EC Directive) Regulations 2002 / Companies Act 2006).
  legalData: 'DINVBOX INTERNATIONAL LTD · Company number 16137759 · 124 City Road, London, United Kingdom, EC1V 2NX',
  // Payment marks: what Stripe Checkout accepts.
  payments: ['Visa', 'Mastercard', 'Apple Pay', 'Google Pay', 'Klarna', 'Amazon Pay', 'Stripe'],
  version: 'v1.0.0',
} as const;


// ─── Plans and pricing (aligned with what the product supports today) ───
export const PRICING = {
  title: 'Choose the plan that grows with your business.',
  subtitle: 'Prices in £/month, VAT excluded. With annual payment you pay 12 months and get the discount. With monthly payment the price is the one shown in brackets.',
  annualNote: 'Annual (discounted)',
  monthlyNote: 'Monthly',
} as const;

export const PLANS = [
  {
    name: 'Starter',
    code: 'basic',
    annualPrice: '£29',
    monthlyPrice: '£35',
    annualTotal: '£348/year (instead of £420)',
    for: 'For the small business starting to invoice digitally.',
    features: [
      'Active and passive e-invoicing',
      'Compliant storage',
      'Prime entry and payment reminders',
      '1 company · 2 users',
    ] as const,
  },
  {
    name: 'Accounting',
    code: 'accounting',
    annualPrice: '£59',
    monthlyPrice: '£69',
    annualTotal: '£708/year (instead of £828)',
    for: 'The main package for those who keep the books in-house.',
    features: [
      'Double-entry bookkeeping and VAT registers',
      'VAT registers (sales/purchases) and settlement reports',
      'Bank reconciliation and financial statements',
      'Accountant access · up to 5 users',
    ] as const,
    highlighted: true,
  },
  {
    name: 'Business',
    code: 'business',
    annualPrice: '£99',
    monthlyPrice: '£119',
    annualTotal: '£1,188/year (instead of £1,428)',
    for: 'For higher volume, inventory and multiple companies.',
    features: [
      'Inventory and higher volume',
      'API and advanced permissions',
      'Phone support',
      'Special multi-company terms',
    ] as const,
  },
] as const;

export const SITE = {
  title: 'Dinvbox',
  description: HERO_GLOBE.lead,
} as const;
