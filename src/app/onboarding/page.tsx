import OnboardingWizard from "./OnboardingWizard";
import DemoModeButton from "@/components/DemoModeButton";
import { createClient } from "@/lib/supabase/server";

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main id="main" className="mx-auto w-full max-w-lg flex-1 px-6 py-16">
      <h1 className="text-heading-sm font-serif font-normal text-paper">Let&apos;s set you up</h1>
      <p className="mt-2 text-body-sm text-fog">A few quick questions, takes under a minute.</p>
      <OnboardingWizard />
      {/* Demo mode is for trying onboarding without an account, so a signed-in user never needs it. */}
      {!user && <DemoModeButton />}
    </main>
  );
}
