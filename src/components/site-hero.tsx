import { HERO, LINKS, LABELS } from '@/lib/contenido-uk';
import { GlobeCanvas } from '@/particles';

/**
 * Hero with the layout of the main site: pill capsule on top (in SiteNav),
 * big centred headline with display tracking, lead paragraph, buttons
 * .btn-primary + .btn-glass with a glass edge, mono labels in the corners.
 * Behind it, the particle globe from the main dinvbox-web repo, heavily muted.
 */
export function SiteHero() {
  return (
    <header className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-24 text-center sm:min-h-[100vh] sm:px-6 sm:pb-20 sm:pt-24">
      {/* Particle globe as a subtle hero background */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.5] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_55%,black_35%,transparent_78%)]"
        aria-hidden="true"
      >
        {/* Shifted down so the nav does not clip its top */}
        <div className="absolute inset-0 translate-y-[5%]">
          <GlobeCanvas logoCount={1} revolutionSeconds={140} logoSeconds={140} calm noZoom />
        </div>
      </div>

      <div className="relative z-10 flex w-full flex-col items-center">
      <h1
        className="max-w-4xl text-balance font-[family-name:var(--sans)] text-[clamp(2rem,8vw,3rem)] font-semibold leading-[var(--lh-display)] tracking-[var(--tracking-display)] text-[#1d1d1f]"
        style={{ fontSize: 'clamp(2.5rem, 7vw, var(--fs-display-1))' }}
      >
        <span className="text-[#C8102E]">{HERO.rotatingWord[0]}</span> {HERO.titleRest}
      </h1>

      <p className="mt-6 max-w-xl text-pretty text-[17px] leading-[var(--lh-body)] text-[#1d1d1f]/60">
        {HERO.intro}
      </p>

      <p className="mt-4 text-[15px] font-medium text-[#0C376C]">{HERO.closing}</p>

      <div className="mt-10 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap">
        <a href={LINKS.createAccount} className="btn btn-primary w-full sm:w-auto">
          {HERO.cta}
          <svg viewBox="0 0 16 16" className="h-4 w-4 stroke-white" fill="none" strokeWidth="2" aria-hidden="true">
            <path d="M5.4 10.6 10.6 5.4M6.6 5.4h4v4" />
          </svg>
        </a>
        <a href={LINKS.discover} className="btn btn-glass w-full sm:w-auto">
          {HERO.ctaSecondary}
        </a>
      </div>

      <p className="mt-8 text-[12px] font-medium uppercase tracking-[0.12em] text-[#1d1d1f]/40">
        {HERO.note}
      </p>

      {/* Corner labels in JetBrains Mono */}
      <div className="pointer-events-none absolute bottom-8 left-5 sm:bottom-10 sm:left-8 hidden font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.2em] text-[#1d1d1f]/40 md:block">
        <span className="block">{LABELS.folio}</span>
        <span className="block">{LABELS.section}</span>
      </div>
      <div className="pointer-events-none absolute bottom-8 right-5 sm:bottom-10 sm:right-8 hidden text-right font-[family-name:var(--mono)] text-[10px] uppercase tracking-[0.2em] text-[#1d1d1f]/40 md:block">
        <span className="block">{LABELS.office}</span>
        <span className="block">{LABELS.status}</span>
      </div>
      </div>
    </header>
  );
}
