import { mark } from "@keystatic/core/content-components";
import { collection, config, fields } from "@keystatic/core";

// Admin for the portfolio content. Local mode for now: files are written to disk,
// GitHub storage is connected later.
const slugPattern = {
  regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  message: "Use only lowercase Latin letters, digits and hyphens, e.g. food-delivery-app.",
};

export default config({
  storage: { kind: "local" },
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
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description: "Project name shown on cards and on the case page.",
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
          description: "Short labels such as Mobile app, Research, Design system.",
          itemLabel: (props) => props.value,
        }),
        shortDescription: fields.text({
          label: "Short description",
          description: "One or two sentences for the project card.",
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
          description: "Shown on the project card and at the top of the case.",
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
            "The full case text. Images can be added from the toolbar. Use Bold for key terms and Accent for the few phrases that matter most (1–2 short phrases per paragraph).",
          components: {
            // {% accent %}phrase{% /accent %}: burgundy semibold text on the case page.
            accent: mark({
              label: "Accent",
              icon: <span aria-hidden="true">A</span>,
              tag: "strong",
              style: { color: "#800e13" },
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
