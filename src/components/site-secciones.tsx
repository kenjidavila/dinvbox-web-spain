import { INVOICING, ERP, SAAS, FAQ, CLOSING, LINKS, PLANS, PRICING } from '@/lib/contenido-uk';

/**
 * Site sections with a dense layout: two-column grid
 * (text on the left, content on the right) on desktop, stacked
 * on mobile. No vertical gaps between blocks.
 */

function Kicker({ children }: { children: string }) {
  return (
    <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#C8102E]">{children}</p>
  );
}

export function Invoicing() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20" id="invoicing">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <Kicker>{INVOICING.kicker}</Kicker>
          <h2 className="mt-3 text-balance text-[var(--fs-title-1)] font-semibold leading-[var(--lh-display)] tracking-[var(--tracking-display)] text-[#1d1d1f]">
            {INVOICING.title}
          </h2>
          <a href={LINKS.createAccount} className="btn btn-primary mt-6 hidden lg:inline-flex !text-[15px]">
            {CLOSING.cta}
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {INVOICING.blocks.map((b) => (
            <div key={b.title} className="glass rounded-[20px] p-6 transition-transform hover:-translate-y-0.5 sm:rounded-[24px]">
              <h3 className="text-[var(--fs-title-3)] font-semibold text-[#0C376C]">{b.title}</h3>
              <p className="mt-2 text-[15px] leading-[var(--lh-body)] text-[#1d1d1f]/60">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Erp() {
  return (
    <section className="py-14 sm:py-20" id="erp" style={{ background: 'rgba(0,0,0,0.025)' }}>
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <Kicker>{ERP.kicker}</Kicker>
            <h2 className="mt-3 text-balance text-[var(--fs-title-1)] font-semibold leading-[var(--lh-display)] tracking-[var(--tracking-display)] text-[#1d1d1f]">
              {ERP.title}
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ERP.groups.map((g) => (
              <div key={g.title} className="glass rounded-[20px] p-6 sm:rounded-[24px]">
                <h3 className="text-[15px] font-semibold text-[#1d1d1f]">{g.title}</h3>
                <ul className="mt-3 space-y-2">
                  {g.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-[14px] leading-[var(--lh-body)] text-[#1d1d1f]/60">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Saas() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20" id="account">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Kicker>{SAAS.kicker}</Kicker>
          <h2 className="mt-3 text-balance text-[var(--fs-title-1)] font-semibold leading-[var(--lh-display)] tracking-[var(--tracking-display)] text-[#1d1d1f]">
            {SAAS.title}
          </h2>
          <a href={LINKS.logIn} className="btn btn-glass mt-6 !text-[15px]">
            Log in to your account
          </a>
        </div>
        <div className="glass rounded-[24px] p-7 sm:rounded-[28px] sm:p-8">
          <ul className="grid gap-4 sm:grid-cols-2">
            {SAAS.points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-[15px] leading-[var(--lh-body)] text-[#1d1d1f]/70">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0C376C]" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="py-14 sm:py-20" id="faq" style={{ background: 'rgba(0,0,0,0.025)' }}>
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <Kicker>{FAQ.title}</Kicker>
        <div className="mt-8 space-y-3">
          {FAQ.items.map((q) => (
            <details key={q.q} className="glass group rounded-[16px] p-5 open:shadow-[var(--vidrio-poso)] sm:rounded-[20px] sm:p-6">
              <summary className="cursor-pointer list-none text-[16px] font-medium text-[#1d1d1f] [&::-webkit-details-marker]:hidden">
                {q.q}
              </summary>
              <p className="mt-2.5 text-[15px] leading-[var(--lh-body)] text-[#1d1d1f]/60">{q.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
      <div className="glass flex flex-col items-center gap-6 rounded-[24px] p-10 text-center sm:rounded-[32px] sm:p-16 lg:flex-row lg:justify-between lg:text-left">
        <div className="max-w-xl">
          <h2 className="text-balance text-[clamp(1.6rem,4vw,var(--fs-title-1))] font-semibold leading-[var(--lh-display)] tracking-[var(--tracking-display)] text-[#1d1d1f]">
            {CLOSING.title}
          </h2>
          <p className="mt-3 text-[16px] leading-[var(--lh-body)] text-[#1d1d1f]/60">
            {CLOSING.text}
          </p>
        </div>
        <a href={LINKS.createAccount} className="btn btn-primary shrink-0">
          {CLOSING.cta}
          <svg viewBox="0 0 16 16" className="h-4 w-4 stroke-white" fill="none" strokeWidth="2" aria-hidden="true">
            <path d="M5.4 10.6 10.6 5.4M6.6 5.4h4v4" />
          </svg>
        </a>
      </div>
    </section>
  );
}


export function Pricing() {
  return (
    <section className="py-14 sm:py-20" id="pricing" style={{ background: 'rgba(0,0,0,0.025)' }}>
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Kicker>Prices exclude VAT</Kicker>
          <h2 className="mt-3 text-balance text-[var(--fs-title-1)] font-semibold tracking-[var(--tracking-display)] text-[#1d1d1f]">
            {PRICING.title}
          </h2>
          <p className="mt-3 text-[15px] leading-[var(--lh-body)] text-[#1d1d1f]/60">{PRICING.subtitle}</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.code}
              className={`glass flex flex-col rounded-[24px] p-7 ${
                'highlighted' in p && p.highlighted ? 'ring-2 ring-[#0C376C]' : ''
              }`}
            >
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#1d1d1f]/50">{p.name}</h3>
              <p className="mt-3 text-[var(--fs-title-1)] font-semibold text-[#1d1d1f]">
                {p.annualPrice}
                <span className="text-[14px] font-normal text-[#1d1d1f]/50">/month</span>
              </p>
              <p className="mt-1 text-[12px] font-medium text-[#C8102E]">
                {PRICING.annualNote}: {p.annualTotal}
              </p>
              <p className="mt-1 text-[13px] text-[#1d1d1f]/50">
                {PRICING.monthlyNote}: {p.monthlyPrice}/month (no discount)
              </p>
              <p className="mt-3 text-[14px] leading-[var(--lh-body)] text-[#1d1d1f]/60">{p.for}</p>
              <ul className="mt-4 flex-1 space-y-2.5 border-t border-black/[0.06] pt-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[14px] leading-[var(--lh-body)] text-[#1d1d1f]/70">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={`https://app.dinvbox.co.uk/register?plan=${p.code}`}
                className={`btn mt-6 w-full ${'highlighted' in p && p.highlighted ? 'btn-primary' : 'btn-glass'}`}
              >
                Choose {p.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
