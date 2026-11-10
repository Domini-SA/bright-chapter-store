import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Hero } from './sections/Hero';
import { Inside } from './sections/Inside';
import { Buy, Faq, Sample } from './sections/Offer';
import { Week } from './sections/Week';
import { TheYear } from './sections/Year';

// Ordem do 04/06: herói · the year · what's inside · the week · free sample · buy · FAQ.
export function HomePage() {
  return (
    <>
      <main id="content">
        <Hero />
        <TheYear />
        <Inside />
        <Week />
        <Sample />
        <Buy />
        <Faq />
      </main>
      <StickyBuyBar />
    </>
  );
}
