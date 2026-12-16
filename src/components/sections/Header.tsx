import { Navigation } from "@/components/Navigation/Navigation";

export function Header({ cvHref }: { cvHref: string | null }) {
  return (
    <div id="nav" className="flex min-h-layout-header-height flex-col justify-center">
      {/* Work is hidden until Selected work returns. */}
      <Navigation cvHref={cvHref} hidden={["work"]} />
    </div>
  );
}
