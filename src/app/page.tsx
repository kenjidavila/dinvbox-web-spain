import { IntroLogo } from '@/components/intro-logo';
import { SiteUk } from '@/components/site-uk';

/**
 * Main page of Dinvbox Web UK.
 *
 * Flow:
 *   1. Minimal intro: just the Dinvbox UK logo on a light background.
 *   2. The website loads with the globe spinning as a dimmed background
 *      behind all the content.
 */
export default function Page() {
  return (
    <main className="relative">
      <IntroLogo />
      <SiteUk />
    </main>
  );
}
