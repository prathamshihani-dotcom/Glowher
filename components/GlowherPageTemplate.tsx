import Header from "@/components/Header";
import HeroGlowher from "@/components/sections/HeroGlowher";
import FocusSection from "@/components/sections/FocusSection";
import GlowWeeklyRhythm from "@/components/sections/GlowWeeklyRhythm";
import GlowSession from "@/components/sections/GlowSession";
import GlowClassPhotos from "@/components/sections/GlowClassPhotos";
import GlowTransformations from "@/components/sections/GlowTransformations";
import GlowDownloads from "@/components/sections/GlowDownloads";
import GlowCoaches from "@/components/sections/GlowCoaches";
import VideoReelsSection from "@/components/sections/VideoReelsSection";
import GlowPricing from "@/components/sections/GlowPricing";
import GlowFAQ from "@/components/sections/GlowFAQ";
import GlowFinalCTA from "@/components/sections/GlowFinalCTA";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import type { GlowherLandingPage } from "@/lib/landingPages";

interface GlowherPageTemplateProps {
  page?: GlowherLandingPage;
}

export default function GlowherPageTemplate({ page }: GlowherPageTemplateProps) {
  return (
    <>
      {/* 1. Shared Header with active GlowHer brand */}
      <Header brand="glowher" />

      <main className="flex-1 flex flex-col">
        {/* 2. Hero in large cotton card with batch timing form + coach faces */}
        <HeroGlowher h1={page?.h1} sub={page?.sub} />

        {/* 3. Inside Our Classes (Live Face Yoga & Abhyanga Google Meet sessions) */}
        <VideoReelsSection mode="classes" id="classes" heading={page?.classesHeading} />

        {page && <FocusSection {...page.focus} />}

        {/* 4. Monday to Friday Weekly Practice Rhythm (3 Face Yoga + 2 Abhyanga) */}
        <GlowWeeklyRhythm heading={page?.rhythmHeading} />

        {/* 5. Your 30-minute session (Face-zone illustration + Bordeaux breakdown) */}
        <GlowSession heading={page?.sessionHeading} />

        {/* 6. Real client transformations & before/after gallery */}
        <GlowTransformations heading={page?.resultsHeading} firstIds={page?.firstResults} />

        {/* 7. Downloadable Client Guides (PDFs) */}
        <GlowDownloads />

        {/* 8. Real face yoga class photos slot (renders when populated) */}
        <GlowClassPhotos />

        {/* 9. Coaches (Manisha & Lipakshi + practice gallery rows) */}
        <GlowCoaches heading={page?.coachesHeading} />

        {/* 10. Real Face Yoga Client Reviews (renders when populated) */}
        <VideoReelsSection mode="feedback" id="reviews" />

        {/* 11. Pricing */}
        <GlowPricing heading={page?.pricingHeading} />

        {/* 12. FAQ ("Good to know.") */}
        <GlowFAQ heading={page?.faqHeading} faqs={page?.faqs} />

        {/* 13. Final CTA band with background photo */}
        <GlowFinalCTA heading={page?.finalHeading} />
      </main>

      {/* 14. Bordeaux Footer */}
      <Footer brand="glowher" />

      {/* 15. Sticky Mobile CTA */}
      <StickyMobileCTA brand="glowher" />
    </>
  );
}
