import { SiteHeader } from '@/components/SiteHeader';
import { LandingStory } from '@/components/LandingStory';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <LandingStory />
      </main>
    </>
  );
}
