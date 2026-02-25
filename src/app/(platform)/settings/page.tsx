import { LanguageSelector } from "@/components/settings/LanguageSelector";
import { ThemeToggle } from "@/components/theme";
import { PageHeader } from "@/components/ui/PageHeader";
import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { design } from "@/lib/design";

export default function SettingsPage() {
  return (
    <div className={design.container}>
      <PageHeader
        title="Settings"
        subtitle="Configure language and preferences."
      />
      <div className="space-y-6">
        <SurfaceCard title="Theme" subtitle="Light, dark, or follow system.">
          <ThemeToggle />
        </SurfaceCard>
        <LanguageSelector />
        <SurfaceCard title="Email preferences" subtitle="Stub for MVP">
          <p className="text-sm text-muted-foreground">Coming soon.</p>
        </SurfaceCard>
      </div>
    </div>
  );
}
