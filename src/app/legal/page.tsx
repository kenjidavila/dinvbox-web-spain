import type { Metadata } from 'next';
import Link from 'next/link';
import { COPYRIGHT, FOOTER } from '@/lib/contenido-uk';

export const metadata: Metadata = {
  title: 'Legal notices · Dinvbox United Kingdom',
  description:
    'Legal notice, terms of service, cancellation and refund, privacy (UK GDPR) and cookies of Dinvbox United Kingdom.',
};

/**
 * Each section has its own anchor (`id`): the footer links to /legal#terms,
 * /legal#privacy, /legal#cookie, /legal#withdrawal and /legal#notice.
 * To publish a new section, just add an object to the array.
 */
const sections: { id: string; title: string; body: string[] }[] = [
  {
    id: 'notice',
    title: 'Legal notice',
    body: [
      'Pursuant to the Electronic Commerce (EC Directive) Regulations 2002 and the Companies Act 2006, the identifying details of the service provider are published as follows:',
      'Company name: DINVBOX INTERNATIONAL LTD · Company number: 16137759 · Registered office: 124 City Road, London, United Kingdom, EC1V 2NX · Email: contact@dinvbox.co.uk · Tel.: +44 20 7946 0958. The company is registered with Companies House (find-and-update.company-information.service.gov.uk/company/16137759) and was incorporated on 16 December 2024.',
      'Dinvbox United Kingdom is the website and SaaS e-invoicing and ERP service of the Dinvbox group, with servers and data hosted in the United Kingdom.',
      'Access to and use of the site implies acceptance of the Terms of Service and the Privacy Notice. We reserve the right to update these documents; material changes are communicated at least 30 days in advance by email.',
    ],
  },
  {
    id: 'terms',
    title: 'Terms of service',
    body: [
      'Dinvbox is accounting software with integrated e-invoicing. It does not replace your accountant: taxes and filing deadlines remain the user\'s responsibility, and the user must verify the data before submitting VAT returns to HMRC via Making Tax Digital (MTD) compatible software.',
      'The account is created with email and password and requires payment of a plan (Starter, Accounting or Business) via Stripe. Prices are in pounds sterling, VAT excluded: UK VAT is calculated and added automatically at checkout. The annual cycle is charged in a single instalment; the monthly cycle every month.',
      'You can change plan or cycle from "My account"; changes apply from the next cycle and any upgrade is prorated. You can cancel the subscription at any time from the Stripe portal: access remains active until the end of the period already paid.',
      'In the event of non-payment, Stripe retries the charge and we notify you by email; after the grace period set out in the conditions, the subscription is suspended and data is kept for 90 days, during which you can export it.',
      'The service is provided "as is". Dinvbox is not liable for indirect damages arising from the use of the software, within the limits of the law.',
    ],
  },
  {
    id: 'withdrawal',
    title: 'Cancellation and refund',
    body: [
      'Under the Consumer Rights Act 2015, if you are a consumer you have the right to cancel within 14 days of the purchase, without giving any reason, by writing to contact@dinvbox.co.uk.',
      'The refund is processed using the same payment method used for the purchase, within 14 days of the cancellation. If you have already used the service (issued invoices, created the ERP), the right of cancellation may be limited to the amounts not yet used, as provided for digital services under the applicable law.',
      'For business customers (VAT-registered), the contractual conditions of the subscribed plan apply.',
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy (UK GDPR)',
    body: [
      'Data controller: DINVBOX INTERNATIONAL LTD (contact@dinvbox.co.uk). Data Protection Officer (DPO): dpo@dinvbox.co.uk.',
      'We process account data (email, company name, VAT number, invoicing data) to provide the service, comply with tax and accounting obligations and manage payments. Legal basis: performance of the contract and legal obligations (art. 6(1)(b) and 6(1)(c) UK GDPR).',
      'E-invoices are exchanged via the PEPPOL network in PEPPOL BIS Billing 3.0 format (mandatory for VAT-registered businesses from 1 April 2029); VAT returns are submitted to HMRC through MTD-compatible software. Data is hosted in the United Kingdom and is not transferred outside the UK without adequate safeguards.',
      'You have the right of access, rectification, erasure, restriction, portability and objection (arts. 15-22 UK GDPR and Data Protection Act 2018). You can exercise them from "My account" (privacy section) or by writing to dpo@dinvbox.co.uk. You also have the right to lodge a complaint with the Information Commissioner\'s Office (ICO, ico.org.uk).',
    ],
  },
  {
    id: 'cookie',
    title: 'Cookies',
    body: [
      'This site only uses technical cookies required for it to work (session, language preferences) and, with your prior consent, anonymised analytics cookies. We do not use third-party advertising profiling cookies.',
      'You can manage or withdraw your consent at any time from the cookie preferences page (link in the footer) or from your browser settings.',
      'The app.dinvbox.co.uk portal uses session cookies for access and multi-tenant navigation; without them, login does not work.',
    ],
  },
];

export default function LegalPage() {
  return (
    <main className="min-h-screen bg-white text-[#1d1d1f]">
      <header className="border-b border-black/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-sm font-semibold tracking-[0.28em] text-[#0B376D]">
            DINVBOX
          </Link>
          <Link href="/" className="text-sm text-black/60 hover:text-black">
            ← Back to the site
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-5 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8102E]">Legal notices</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#0B376D] sm:text-4xl">
          Terms, privacy and cookies
        </h1>
        <p className="mt-3 text-sm text-black/60">
          Last updated: December 2026. Sections: legal notice, terms, cancellation, privacy, cookies.
        </p>
        <nav className="mt-6 flex flex-wrap gap-2" aria-label="Legal sections">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-black/10 px-3 py-1 text-xs text-black/70 hover:border-[#0B376D] hover:text-[#0B376D]"
            >
              {s.title}
            </a>
          ))}
        </nav>
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="mt-10 scroll-mt-20">
            <h2 className="text-xl font-semibold text-[#0B376D]">{s.title}</h2>
            {s.body.map((p, i) => (
              <p key={i} className="mt-3 text-[15px] leading-7 text-black/80">
                {p}
              </p>
            ))}
          </section>
        ))}
        <footer className="mt-14 border-t border-black/10 pt-6 text-xs uppercase tracking-[0.16em] text-black/40">
          {COPYRIGHT} · {FOOTER.legalData}
        </footer>
      </div>
    </main>
  );
}
