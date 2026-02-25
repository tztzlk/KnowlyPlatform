import { auth } from "@/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";

export default async function OnboardingPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?next=/onboarding");

  const profile = await db.userProfile.findUnique({ where: { userId: session.user.id } });
  if (profile) redirect("/dashboard");

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <OnboardingForm />
    </div>
  );
}
