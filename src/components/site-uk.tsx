import { SiteNav } from './site-nav';
import { GlobeBackground } from './globe-background';
import { SiteHero } from './site-hero';
import { Invoicing, Erp, Saas, Pricing, Faq, Closing } from './site-secciones';
import { SiteFooter } from './site-pie';

/**
 * Complete Dinvbox website (United Kingdom), final copy.
 * Shown after the globe cycle.
 */
export function SiteUk() {
  return (
    <div className="relative bg-[#FEFEFE]">
      {/* Globe spinning as a dimmed background behind everything */}
      <GlobeBackground />
      <SiteNav />
      <main>
        <SiteHero />
        <Invoicing />
        <Erp />
        <Saas />
        <Pricing />
        <Faq />
        <Closing />
      </main>
      <SiteFooter />
    </div>
  );
}
