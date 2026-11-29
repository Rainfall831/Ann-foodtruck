import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { getRepositories } from "@/repositories";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const repos = getRepositories();
  const [branding, navigation, contact, config, locations] = await Promise.all([
    repos.branding.getBranding(),
    repos.branding.getNavigation(),
    repos.content.getContact(),
    repos.schedule.getOperatingConfig(),
    repos.locations.getLocations(),
  ]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <AnnouncementBar config={config} locations={locations} />
      <Header branding={branding} navigation={navigation} />
      <main id="main-content" className="flex-1 pb-20 md:pb-0">
        {children}
      </main>
      <Footer branding={branding} navigation={navigation} contact={contact} />
      <MobileStickyBar />
    </>
  );
}
