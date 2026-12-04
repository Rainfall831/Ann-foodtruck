import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CoastalEffects } from "@/components/layout/CoastalEffects";
import { getRepositories } from "@/repositories";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const repos = getRepositories();
  const [branding, navigation, contact] = await Promise.all([
    repos.branding.getBranding(),
    repos.branding.getNavigation(),
    repos.content.getContact(),
  ]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header branding={branding} navigation={navigation} />
      {children}
      <Footer
        branding={branding}
        contact={contact}
        navigation={navigation}
      />
      <CoastalEffects />
    </>
  );
}
