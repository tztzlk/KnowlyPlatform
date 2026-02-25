import { auth } from "@/auth";
import {
  LandingFAQ,
  LandingFeatures,
  LandingFooter,
  LandingForSchools,
  LandingHeader,
  LandingHero,
  LandingHowItWorks,
  LandingPlatformPreview,
  LandingPricing,
  LandingSegments,
  LandingTestimonial,
} from "@/components/landing";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth();
  if (session?.user?.id) redirect("/dashboard");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingHeader />
      <main>
        <LandingHero />
        <LandingHowItWorks />
        <LandingFeatures />
        <LandingPlatformPreview />
        <LandingSegments />
        <LandingForSchools />
        <LandingTestimonial />
        <LandingPricing />
        <LandingFAQ />
        <LandingFooter />
      </main>
    </div>
  );
}
