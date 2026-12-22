import Markdoc, { Tag, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { createElement, type ReactNode } from "react";

import { ImageLightbox } from "@/components/ImageLightbox/ImageLightbox";
import type { WorkImage } from "@/lib/work";

// Width of a body image: the page container (max-w-layout minus the side gutters).
const imageSizes =
  "(min-width: 1440px) 1280px, (min-width: 1024px) calc(100vw - 160px), calc(100vw - 48px)";

// Every element after the first gets space above it; headings get more.
const text = "mt-4 first:mt-0 max-w-lead";

// Custom marks of the editor (keystatic.config.tsx), mapped to elements handled below.
const markdocConfig = { tags: { accent: { render: "accent" } } };

function attr(tag: Tag, name: string): string {
  const value = tag.attributes[name];
  return typeof value === "string" ? value : "";
}

function isImage(node: RenderableTreeNode): node is Tag {
  return Tag.isTag(node) && node.name === "img";
}

function render(node: RenderableTreeNode, key?: number): ReactNode {
  if (Array.isArray(node)) return node.map((child, index) => render(child, index));
  if (!Tag.isTag(node)) return node as ReactNode;

  const children = node.children.map((child, index) => render(child, index));

  switch (node.name) {
    case "h1":
    case "h2":
      // The page title is the only h1, so a heading typed as level 1 or 2 becomes a section heading.
      return (
        <h2 key={key} className="mt-layout-section-gap mb-2 border-t border-line pt-8 font-serif text-heading font-normal text-accent first:mt-0 first:border-t-0 first:pt-0">
          {children}
        </h2>
      );
    case "label":
      // A section heading that has a statement under it: a small label, as on the other pages.
      return (
        <h2 key={key} className="mt-layout-section-gap mb-4 border-t border-line pt-8 text-caption uppercase text-ink-muted first:mt-0 first:border-t-0 first:pt-0">
          {children}
        </h2>
      );
    case "statement":
      // Accent words turn italic here, not bold.
      return (
        <p key={key} className="font-serif text-display font-normal text-accent">
          {node.children.map((child, index) =>
            Tag.isTag(child) && child.name === "accent" ? (
              <em key={index}>{child.children.map((part, i) => render(part, i))}</em>
            ) : (
              render(child, index)
            ),
          )}
        </p>
      );
    case "h3":
    case "h4":
    case "h5":
    case "h6":
      return (
        <h3 key={key} className="mt-8 first:mt-0 max-w-lead text-card-title text-ink">
          {children}
        </h3>
      );
    case "p": {
      // A paragraph that holds only an image is the image itself, not text.
      const only = node.children.length === 1 ? node.children[0] : null;
      if (only && isImage(only)) return render(only, key);
      return (
        <p key={key} className={`${text} text-body text-ink`}>
          {children}
        </p>
      );
    }
    case "img": {
      const width = Number(node.attributes.width);
      const height = Number(node.attributes.height);
      // Real size and no cropping: tall screens stay tall. Lazy loading is the default.
      return (
        <figure key={key} className="my-8 first:mt-0 last:mb-0">
          <ImageLightbox image={{ src: attr(node, "src"), width, height }} alt={attr(node, "alt")} sizes={imageSizes} />
        </figure>
      );
    }
    case "ul":
      return (
        <ul key={key} className={`${text} list-disc ps-6 text-body text-ink`}>
          {children}
        </ul>
      );
    case "ol":
      return (
        <ol key={key} className={`${text} list-decimal ps-6 text-body text-ink`}>
          {children}
        </ol>
      );
    case "li":
      return (
        <li key={key} className="mt-2 first:mt-0">
          {children}
        </li>
      );
    case "a":
      return (
        <a
          key={key}
          href={attr(node, "href")}
          className="rounded-control text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {children}
        </a>
      );
    case "strong":
      // Set by hand in the editor (Bold); about 1–2 short phrases per paragraph.
      return <strong key={key} className="font-semibold">{children}</strong>;
    case "accent":
      return <strong key={key} className="font-semibold text-accent">{children}</strong>;
    case "em":
      return <em key={key}>{children}</em>;
    case "s":
      return <s key={key}>{children}</s>;
    case "code":
      return (
        <code key={key} className="rounded-control bg-surface px-2 text-caption">
          {children}
        </code>
      );
    case "pre":
      return (
        <pre key={key} className="mt-4 first:mt-0 max-w-lead overflow-x-auto rounded-card bg-surface p-4 text-caption text-ink">
          {children}
        </pre>
      );
    case "blockquote":
      return (
        <blockquote key={key} className="mt-6 first:mt-0 max-w-lead border-l border-accent ps-6 font-serif text-lead italic text-ink">
          {children}
        </blockquote>
      );
    case "hr":
      return <hr key={key} className="my-8 w-8 border-accent" />;
    case "table":
      return (
        <div key={key} className="mt-4 first:mt-0 max-w-lead overflow-x-auto text-body text-ink">
          <table className="w-full text-start">{children}</table>
        </div>
      );
    case "th":
    case "td": {
      const Cell = node.name;
      return (
        <Cell key={key} className="border-b border-line p-2 text-start">
          {children}
        </Cell>
      );
    }
    case "br":
      return <br key={key} />;
    default:
      // Anything else (thead, tbody, tr, …) keeps its plain element.
      return node.name ? createElement(node.name, { key }, children) : null;
  }
}

/** The case study text: Markdoc rendered with the site typography; images keep their real proportions. */
const isSectionHeading = (node: RenderableTreeNode): node is Tag =>
  Tag.isTag(node) && (node.name === "h1" || node.name === "h2" || node.name === "label");

// The longest paragraph under a section heading that still reads as a statement, not as body text.
const statementLength = 60;

const textOf = (node: RenderableTreeNode): string =>
  Tag.isTag(node) ? node.children.map(textOf).join("") : typeof node === "string" ? node : "";

// A short first paragraph under a section heading is its statement; the heading becomes a label.
function markStatements(tree: RenderableTreeNode) {
  if (!Tag.isTag(tree)) return;
  tree.children.forEach((node, index) => {
    const next = tree.children[index + 1];
    if (!isSectionHeading(node) || !next || !Tag.isTag(next) || next.name !== "p") return;
    const length = textOf(next).length;
    if (length === 0 || length > statementLength) return;
    node.name = "label";
    next.name = "statement";
  });
}

// A paragraph that holds only an image.
function imageOf(node: RenderableTreeNode): Tag | null {
  if (!Tag.isTag(node) || node.name !== "p" || node.children.length !== 1) return null;
  const only = node.children[0];
  return isImage(only) ? only : null;
}

const isStepHeading = (node: RenderableTreeNode): node is Tag => Tag.isTag(node) && /^h[3-6]$/.test(node.name);

type Item = { node: RenderableTreeNode; index: number };

// "Design Process" with a subheading per stage: the stages are a numbered sequence joined by a thin line,
// with the image beside them from lg. Everything shown still comes from the editor.
function renderProcess(section: Item[], images: Item[], texts: Item[]) {
  const [heading, ...rest] = texts;
  const intro: Item[] = [];
  const steps: Item[][] = [];
  rest.forEach((item) => {
    if (isStepHeading(item.node)) steps.push([item]);
    else (steps.at(-1) ?? intro).push(item);
  });
  const draw = (items: Item[]) => items.map(({ node, index }) => render(node, index));
  const labelled = Tag.isTag(heading.node) && heading.node.name === "label";

  return (
    <div key={section[0].index} className="mt-layout-section-gap rounded-card border border-line p-6">
      {/* The label sits above both columns, so the statement starts level with the image. */}
      {labelled ? draw([heading]) : null}
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div>
          {labelled ? draw(intro.slice(0, 1)) : (
            <h2 className="font-serif text-display font-normal text-accent">
              {(heading.node as Tag).children.map((child, index) => render(child, index))}
            </h2>
          )}
          <div className="mt-8">
            {intro.length > (labelled ? 1 : 0) ? <div className="mb-6">{draw(intro.slice(labelled ? 1 : 0))}</div> : null}
            <ol>
              {steps.map(([step, ...body]) => (
                <li key={step.index} className="group flex gap-4">
                  {/* Decorative: the dot of the stage and the line down to the next one. */}
                  <span aria-hidden="true" className="flex w-2 shrink-0 flex-col items-center">
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
                    <span className="w-px flex-1 bg-line group-last:hidden" />
                  </span>
                  <div className="pb-8 group-last:pb-0">
                    <h3 className="text-card-title font-semibold text-ink">{(step.node as Tag).children.map((child, index) => render(child, index))}</h3>
                    <div className="mt-2">{draw(body)}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        {/* Half the card: the same size as each of the two images of the next section. */}
        <div>{draw(images)}</div>
      </div>
    </div>
  );
}

// The text is split into sections at each heading, and the layout follows from what a section holds:
// "Outcome" closes the story on a card; a section with images puts the text beside them from lg.
function renderSections(tree: RenderableTreeNode): ReactNode {
  if (!Tag.isTag(tree)) return render(tree);

  const sections: { node: RenderableTreeNode; index: number }[][] = [];
  tree.children.forEach((node, index) => {
    if (sections.length === 0 || isSectionHeading(node)) sections.push([]);
    sections[sections.length - 1].push({ node, index });
  });

  const draw = (items: (typeof sections)[number]) => items.map(({ node, index }) => render(node, index));

  return (
    <article>
      {sections.map((section) => {
        const [first] = section;
        const headed = isSectionHeading(first.node);
        const images = section.filter(({ node }) => imageOf(node));
        const texts = section.filter(({ node }) => !imageOf(node));

        if (headed && (first.node as Tag).children.join("").trim() === "Outcome") {
          return (
            <div key={first.index} className="mt-layout-section-gap rounded-card bg-surface p-6">
              {draw(section)}
            </div>
          );
        }

        if (!headed || images.length === 0 || texts.length < 2) return draw(section);

        const tall = images.some(({ node }) => {
          const { width, height } = imageOf(node)!.attributes;
          return Number(height) > Number(width) * 1.5;
        });

        if (
          (first.node as Tag).children.join("").trim() === "Design Process" &&
          texts.filter(({ node }) => isStepHeading(node)).length > 1
        ) {
          return renderProcess(section, images, texts);
        }

        const card = "mt-layout-section-gap rounded-card border border-line p-6";

        // Several images: the introduction on top, then one column per image with the text that follows it.
        if (images.length > 1) {
          const start = section.indexOf(images[0]);
          const columns: (typeof sections)[number][] = [];
          section.slice(start).forEach((item) => {
            if (imageOf(item.node)) columns.push([]);
            columns[columns.length - 1].push(item);
          });

          return (
            <div key={first.index} className={card}>
              {draw(section.slice(0, start))}
              <div className="mt-6 grid items-start gap-x-6 gap-y-8 md:grid-cols-2">
                {columns.map((column) => (
                  <div key={column[0].index}>{draw(column)}</div>
                ))}
              </div>
            </div>
          );
        }

        // Beside a tall image the text stays at the top, otherwise it would sit far down the page.
        if ((first.node as Tag).name === "label") {
          return (
            <div key={first.index} className={card}>
              {draw(texts.slice(0, 1))}
              <div className="grid items-start gap-6 lg:grid-cols-2">
                <div>{draw(texts.slice(1))}</div>
                <div>{draw(images)}</div>
              </div>
            </div>
          );
        }

        return (
          <div key={first.index} className={`${card} grid gap-6 lg:grid-cols-2 ${tall ? "items-start" : "items-center"}`}>
            <div>{draw(texts)}</div>
            {/* Half the card, the same size as each of two images side by side. */}
            <div>{draw(images)}</div>
          </div>
        );
      })}
    </article>
  );
}

export function CaseBody({ body, images }: { body: string; images: Record<string, WorkImage> }) {
  const tree = Markdoc.transform(Markdoc.Ast.fromJSON(body) as Node, markdocConfig);

  // Give every <img> its real width and height before it is rendered.
  (function addSizes(node: RenderableTreeNode) {
    if (Array.isArray(node)) return node.forEach(addSizes);
    if (!Tag.isTag(node)) return;
    if (node.name === "img") {
      const size = images[attr(node, "src")];
      if (size) Object.assign(node.attributes, { width: size.width, height: size.height });
    }
    node.children.forEach(addSizes);
  })(tree);

  markStatements(tree);

  return <div className="flex flex-col">{renderSections(tree)}</div>;
}
