const REPO = 'https://github.com/iamgio/quarkdown';
const STUDIO_FEEDBACK_REPO = 'https://github.com/quarkdown-labs/studio-feedback';
const VSCODE_REPO = 'https://github.com/quarkdown-labs/quarkdown-vscode';
/** Where visitors reach Quarkdown by email. */
export const contactEmail = 'info@quarkdown.com';

// Quarkdown Studio's origin: the local dev server while developing, the deployed Studio otherwise.
const STUDIO = import.meta.env.DEV ? 'http://localhost:5173' : 'https://studio.quarkdown.com';

/** How often a paid plan is billed, as Quarkdown Studio names it. */
export type BillingInterval = 'monthly' | 'yearly';

/** Currency a paid plan is charged in, as Quarkdown Studio names it (lower-case ISO 4217). */
export type Currency = 'usd' | 'eur' | 'gbp';

/** Studio route that opens a checkout for a plan, billed every interval in a currency. */
const checkout = (plan: string, interval: BillingInterval, currency: Currency) =>
  `${STUDIO}/billing/checkout?${new URLSearchParams({ plan, interval, currency })}`;

/** A link that composes an email to Quarkdown, optionally prefilled. */
export function mailto(subject?: string, body?: string) {
  const fields = Object.entries({ subject, body })
    .filter(([, value]) => value)
    // Not URLSearchParams: mail clients do not read `+` as a space.
    .map(([key, value]) => `${key}=${encodeURIComponent(value!)}`);
  return `mailto:${contactEmail}${fields.length > 0 ? `?${fields.join('&')}` : ''}`;
}

export const links = {
  base: 'https://quarkdown.com',
  wiki: '/wiki',
  quickstart: '/wiki/quickstart',
  install: '/#install',
  docs: '/docs/quarkdown-stdlib',
  // TODO: point to the tools index page once it exists.
  tools: '/',
  vsCode: '/vs-code',
  blog: '/blog',
  pricing: '/pricing',
  education: '/pricing/education',
  privacy: '/privacy',
  terms: '/terms',
  feedback: '/feedback',
  issues: {
    quarkdown: `${REPO}/issues/new`,
    studio: `${STUDIO_FEEDBACK_REPO}/issues/new`,
    vsCode: `${VSCODE_REPO}/issues/new`,
  },
  studio: STUDIO,
  studioPage: '/studio',
  tryStudio: `${STUDIO}/open`,
  packages: `${STUDIO}/atoms`,
  waitlist: `${STUDIO}/waitlist`,
  upgrade: (interval: BillingInterval, currency: Currency) => checkout('pro', interval, currency),
  contact: mailto(),
  productHunt: 'https://www.producthunt.com/products/quarkdown',
  discord: '/discord',
  discussions: `${REPO}/discussions`,
  sponsor: 'https://github.com/sponsors/iamgio',
  repo: REPO,
  learnMore: `${REPO}?tab=readme-ov-file#table-of-contents`,
} as const;
