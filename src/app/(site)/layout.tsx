import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import "@/styles/globals.css";
import { getSiteSettings } from "@/lib/sanityQueries";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <div className="flex min-h-screen flex-col font-sans antialiased text-slate-900 bg-white">
      <Navbar 
        logo={settings?.navigationSection?.logo} 
        logoTitle={settings?.navigationSection?.logoTitle || settings?.siteTitle} 
        navLinks={settings?.navigationSection?.navbarLinks} 
        ctaText={settings?.heroSection?.heroCTAButtonText} 
      />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
      <Toaster />
    </div>
  );
}
