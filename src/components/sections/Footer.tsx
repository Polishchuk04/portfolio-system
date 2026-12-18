import { TextLink } from "@/components/TextLink/TextLink";

// The LinkedIn address will be provided separately. Until then the link is shown as unavailable.
const linkedinHref: string | null = null;

export function Footer() {
  return (
    <footer id="footer" className="bg-accent text-canvas">
      <div className="mx-auto grid max-w-layout gap-2 px-layout-gutter py-8 lg:grid-cols-2 lg:items-center lg:gap-8">
        <p className="font-serif text-heading font-normal italic">Vladyslava Polishchuk</p>
        <div className="flex flex-col md:flex-row md:flex-wrap md:items-center md:gap-6">
          <p className="text-caption">UI/UX Designer · Based in London</p>
          <TextLink tone="light" size="body" href={linkedinHref ?? undefined} disabled={linkedinHref === null}>
            LinkedIn
          </TextLink>
        </div>
      </div>
    </footer>
  );
}
