import Image from 'next/image';
import { COPYRIGHT, FOOTER } from '@/lib/contenido-uk';
import { GlobeCanvas } from '@/particles';

/**
 * Footer with the United Kingdom logo, link columns and contact details.
 * Dark brand-blue background, white text — like the liquid glass bar.
 * At the very bottom, the particle globe peeks out (top arc), very subtle.
 */
export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#081835] text-white" id="contact">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[240px] opacity-[0.12] [mask-image:linear-gradient(to_bottom,transparent,black_55%)] sm:h-[300px]"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-[130px] h-[520px] w-[520px] -translate-x-1/2 sm:top-[160px] sm:h-[640px] sm:w-[640px]">
          <GlobeCanvas logoCount={1} revolutionSeconds={120} logoSeconds={120} calm noZoom />
        </div>
      </div>
      <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Image
              src="/logos/reino-unido-white.png"
              alt="Dinvbox United Kingdom"
              width={160}
              height={44}
              className="h-auto w-[120px] sm:w-[140px]"
            />
            <p className="mt-4 text-sm font-medium text-white/80">{FOOTER.description}</p>
            <p className="mt-2 text-sm text-white/50">{FOOTER.motto}</p>
            <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Accepted payment methods">
              {FOOTER.payments.map((p) => (
                <span
                  key={p}
                  className="rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/60"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5" aria-label="Footer">
            {FOOTER.columns.map((c) => (
              <div key={c.title}>
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-white/90">
                  {c.title}
                  {'note' in c ? <small className="block text-white/40 normal-case tracking-normal">{c.note}</small> : null}
                </h2>
                <ul className="mt-3 space-y-2">
                  {c.links.map((e) => (
                    <li key={e.label}>
                      <a href={e.href} className="text-sm text-white/60 transition-colors hover:text-white">
                        {e.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <address className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-8 text-sm not-italic text-white/50 sm:flex-row sm:gap-6">
          <span>{FOOTER.address}</span>
          <a href={`mailto:${FOOTER.email}`} className="transition-colors hover:text-white">{FOOTER.email}</a>
          <a href={`tel:${FOOTER.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-white">{FOOTER.phone}</a>
        </address>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <span>{FOOTER.legalData}</span>
          <span>{COPYRIGHT}</span>
          <span>{FOOTER.version}</span>
        </div>
      </div>
    </footer>
  );
}
