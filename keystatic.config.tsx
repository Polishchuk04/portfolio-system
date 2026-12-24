import { mark } from "@keystatic/core/content-components";
import { collection, config, fields } from "@keystatic/core";

// Admin for the portfolio content. The live site saves through GitHub (commits to the
// repository's default branch, `main`). Development writes files to disk, unless started with
// NEXT_PUBLIC_KEYSTATIC_GITHUB=1.
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export const githubRepo = "Polishchuk04/portfolio-system";

const slugPattern = {
  regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  message: "Use only lowercase Latin letters, digits and hyphens, e.g. food-delivery-app.",
};

export default config({
  storage: useGitHub
    ? { kind: "github", repo: githubRepo }
    : { kind: "local" },
  ui: {
    brand: { name: "Portfolio admin" },
  },
  collections: {
    work: collection({
      label: "Work",
      slugField: "title",
      path: "src/content/work/*/",
      format: { contentField: "caseStudy" },
      // Document in the centre, the rest of the fields in the sidebar.
      entryLayout: "content",
      columns: ["order", "draft"],
      // "Preview" button of an entry. Only with GitHub storage: the preview checks the GitHub sign-in.
      previewUrl: useGitHub ? "/preview/start?slug={slug}" : undefined,
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description: "Write it as \"Name — kind of product\": the case page shows the second part as a subtitle.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Slug",
            description:
              "Case URL, typed by hand. Lowercase Latin letters, digits and hyphens only.",
            // No auto-generation from the title: the slug is always entered manually.
            generate: () => "",
            validation: { length: { min: 1 }, pattern: slugPattern },
          },
        }),
        role: fields.text({
          label: "Role",
          description: "Your role on the project, e.g. UI/UX designer.",
        }),
        year: fields.integer({
          label: "Year",
          description: "Year the project was completed.",
        }),
        order: fields.integer({
          label: "Order",
          description: "Position in the list of cases. Lower numbers come first.",
          validation: { isRequired: true },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description: "Put the platform first (Mobile App, Web App): it is shown on cards and as Platform on the case page.",
          itemLabel: (props) => props.value,
        }),
        shortDescription: fields.text({
          label: "Short description",
          description: "Two or three sentences for the project card and the case header. Do not repeat the case text.",
          multiline: true,
        }),
        caseIntro: fields.text({
          label: "Case intro",
          description:
            "Optional sentence under the short description, on the case page only. Do not repeat the case text.",
          multiline: true,
        }),
        coverImage: fields.image({
          label: "Cover image",
          description: "Card and top of the case. Cards crop it to 4:3, so keep the key content away from the edges. Use the same proportions for every case.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        coverAlt: fields.text({
          label: "Cover alt text",
          description: "Describes the cover for screen readers. Leave empty if it is purely decorative.",
        }),
        caseStudy: fields.markdoc({
          label: "Case study",
          description:
            "Sections start with Heading 2: Overview, The Challenge, Design Process, Design Solution, Outcome. " +
            "A short first line (up to 60 characters) becomes the large statement. " +
            "Overview: statement, lead sentence, then the rest. " +
            "Without images: two Heading 3 with text make two role cards; two Heading 3 with only a list make two word cards (italic stays italic); three make a row of points. " +
            "Design Process: a Heading 3 per step, then one image. " +
            "Use Accent for 1–2 short phrases per paragraph.",
          components: {
            // {% accent %}phrase{% /accent %}: burgundy serif italic on the case page; the editor previews it close to that.
            accent: mark({
              label: "Accent",
              icon: <span aria-hidden="true">A</span>,
              tag: "strong",
              // The admin has no site tokens, so the accent colour is repeated here.
              style: { color: "#800e13", fontStyle: "italic" },
              schema: {},
            }),
          },
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work/",
            },
          },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Drafts are not published on the site.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "OG image",
          description: "Image used when the case is shared (recommended 1200 × 630).",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
      },
    }),
  },
});
