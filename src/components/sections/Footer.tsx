import { HomeLink } from "@/components/sections/HomeLink";
import { TextLink } from "@/components/TextLink/TextLink";
import { linkedinHref } from "@/lib/profiles";

export function Footer() {
  return (
    <footer id="footer" className="bg-accent text-canvas">
      <div className="mx-auto grid max-w-layout gap-2 px-layout-gutter py-8 lg:grid-cols-3 lg:items-center lg:gap-8">
        {/* Same target as the name in the header: the top of the home page. */}
        <HomeLink>Vladyslava Polishchuk</HomeLink>
        <div className="flex flex-col md:flex-row md:flex-wrap md:items-center md:gap-6 lg:contents">
          <p className="text-caption lg:text-center">UI/UX Designer · Based in London</p>
          <div className="lg:justify-self-end">
            <TextLink tone="light" size="body" href={linkedinHref}>
              LinkedIn
            </TextLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
