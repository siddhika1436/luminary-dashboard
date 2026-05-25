import { Sidebar, MobileNav } from "@/components/sidebar/Sidebar";
import { TopBar } from "@/components/ui/TopBar";
import { CursorSpotlight } from "@/components/ui/CursorSpotlight";
import { CommandPalette } from "@/components/ui/CommandPalette";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <CursorSpotlight />
      <CommandPalette />
      <Sidebar />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden relative z-10">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 pb-24 lg:pb-6">
          {children}
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
