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
      // As "Technology" on the About page: a serif title over a dot and line (decorative).
      return (
        <div key={key} className="mt-8 first:mt-0">
          <h3 className="font-serif text-heading font-normal text-accent">{children}</h3>
          <div aria-hidden="true" className="mt-4 flex h-2 items-center">
            <span className="size-2 shrink-0 rounded-full bg-accent" />
            {/* In a left column the line bridges the gap, so it runs unbroken across both columns. */}
            <span className="h-px flex-1 bg-line md:group-odd:group-not-last:-mr-6" />
          </div>
        </div>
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
      // Bold looks like Accent: every highlighted phrase has one style. About 1–2 short phrases per paragraph.
      return <em key={key} className="font-serif text-lead text-accent">{children}</em>;
    case "accent":
      // As the highlighted phrases on the About page: serif italic, a step larger than the text.
      return <em key={key} className="font-serif text-lead text-accent">{children}</em>;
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

// "Design Process" with a subheading per stage: each stage has a serif title over a thin line,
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
                <li key={step.index} className="mt-8 first:mt-0">
                  <h3 className="font-serif text-heading font-normal text-accent">{(step.node as Tag).children.map((child, index) => render(child, index))}</h3>
                  <div aria-hidden="true" className="mt-4 h-px bg-line" />
                  {body.map(({ node, index }) => (
                    <p key={index} className="mt-4 text-body text-ink">
                      {Tag.isTag(node) ? node.children.map((child, i) => render(child, i)) : render(node)}
                    </p>
                  ))}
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

// Decorative icons of the points, chosen by the first word of the subheading (Lucide: search, funnel, calendar).
const pointIcons: Record<string, string> = {
  Discovery: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3",
  Selection: "M3 4h18l-7 8v7l-4 2v-9L3 4Z",
  Booking: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
};

// A column titled above its image: title, short description, then the image right under it.
// Highlighted phrases are a quarter larger than the description, not as large as in running text.
function renderTitled(column: Item[]) {
  const [title, ...rest] = column;

  return (
    <div key={title.index} className="group">
      {/* The title with its dot and line, the same as other subheadings. */}
      {render(title.node)}
      {rest.map(({ node, index }) =>
        imageOf(node) ? (
          <div key={index} className="mt-4">{render(node)}</div>
        ) : (
          <p key={index} className="mt-4 text-body leading-relaxed text-ink">
            {(node as Tag).children.map((child, i) =>
              Tag.isTag(child) && (child.name === "accent" || child.name === "strong") ? (
                <em key={i} className="font-serif text-brand font-normal italic text-accent">{child.children.map((part, j) => render(part, j))}</em>
              ) : (
                render(child, i)
              ),
            )}
          </p>
        ),
      )}
    </div>
  );
}

// Two roles (two subheadings): a card each, the first filled and the second outlined.
// Under a subheading: the audience as a small label, then the description.
function renderRoles(roles: Item[][]) {
  const inner = ({ node }: Item) => (Tag.isTag(node) ? node.children.map((child, i) => render(child, i)) : render(node));

  return (
    <ul className="mt-6 flex flex-col gap-6">
      {roles.map(([role, label, ...body], i) => (
        <li key={role.index} className={`flex flex-col gap-3 rounded-card border border-accent p-6 ${i === 0 ? "bg-accent text-canvas" : "text-ink"}`}>
          {label ? <p className={`text-caption uppercase ${i === 0 ? "text-canvas" : "text-ink-muted"}`}>{inner(label)}</p> : null}
          <h3 className={`font-serif text-heading font-normal italic ${i === 0 ? "text-canvas" : "text-accent"}`}>{inner(role)}</h3>
          {body.map((item) => (
            <p key={item.index} className="text-body">
              {inner(item)}
            </p>
          ))}
        </li>
      ))}
    </ul>
  );
}

// Two subheadings, each with only a list: two cards side by side, the first outlined and the second filled.
// The first holds a cluster of words, the second a column of them; a word written in italics stays italic.
function renderContrast(sides: Item[][]) {
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-12">
      {sides.map(([side, list], i) => {
        const filled = i === 1;
        const words = (list.node as Tag).children as Tag[];
        return (
          <div key={side.index} className={`flex flex-col rounded-card border border-accent p-6 ${filled ? "bg-accent text-canvas lg:col-span-5 xl:col-span-6" : "text-accent lg:col-span-7 xl:col-span-6"}`}>
            <h3 className={`text-caption uppercase ${filled ? "text-canvas" : "text-ink-muted"}`}>{(side.node as Tag).children.map((child, j) => render(child, j))}</h3>
            <ul className={`mt-6 flex flex-1 ${filled ? "flex-col items-center justify-between gap-8" : "flex-wrap content-between items-baseline justify-around gap-4"}`}>
              {words.map((word, j) => {
                const italic = word.children.some((child) => Tag.isTag(child) && child.name === "em");
                // Every third word of the cluster takes a line of its own.
                const alone = !filled && j % 3 === 2 ? "basis-full text-center" : "";
                const size = italic && !filled ? "text-lead md:text-heading" : "text-heading md:text-display";
                return (
                  <li key={j} className={`font-serif font-normal ${size} ${italic ? "italic" : ""} ${alone}`}>
                    {textOf(word)}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

// A section without images but with several subheadings: a card with the introduction on top and the
// points side by side under a line.
function renderPoints(section: Item[]) {
  const intro: Item[] = [];
  const points: Item[][] = [];
  section.forEach((item) => {
    if (isStepHeading(item.node)) points.push([item]);
    else (points.at(-1) ?? intro).push(item);
  });

  if (points.length === 2) {
    const lists = points.every(([, ...body]) => body.length === 1 && Tag.isTag(body[0].node) && body[0].node.name === "ul");
    return (
      <div key={section[0].index} className="mt-layout-section-gap rounded-card border border-line p-6">
        {intro.map(({ node, index }) => render(node, index))}
        {lists ? renderContrast(points) : renderRoles(points)}
      </div>
    );
  }

  return (
    <div key={section[0].index} className="mt-layout-section-gap rounded-card border border-line p-6">
      {intro.map(({ node, index }) => render(node, index))}
      <ul className="mt-6 grid gap-6 md:grid-cols-3">
        {points.map(([point, ...body]) => {
          const icon = pointIcons[textOf(point.node).split(" ")[0]];
          return (
            <li key={point.index} className="group flex flex-col">
              <div className="flex items-center gap-2">
              {icon ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 shrink-0 text-accent">
                  <path d={icon} />
                </svg>
              ) : null}
              <h3 className="font-serif text-heading font-normal text-accent">{(point.node as Tag).children.map((child, index) => render(child, index))}</h3>
              </div>
              {/* Decorative: one line across the columns, with a dot where each begins. */}
              <div aria-hidden="true" className="mt-4 flex h-2 items-center">
                {/* The lead-in puts the middle of the dot under the middle of the icon. */}
                <span className="h-px w-2 shrink-0 md:bg-line md:group-first:bg-transparent" />
                <span className="size-2 shrink-0 rounded-full bg-accent" />
                <span className="h-px flex-1 bg-line md:group-not-last:-mr-6" />
              </div>
              <div className="flex flex-1">
                {/* Decorative: from md the divider hangs from the middle of the dot. Not in the first column. */}
                <span aria-hidden="true" className="hidden w-6 shrink-0 justify-center md:flex md:group-first:hidden">
                  <span className="w-px bg-line" />
                </span>
                <div className="pt-2 pl-8 md:pl-2 md:group-first:pl-8">
              {body.map(({ node, index }) => (
                <p key={index} className="mt-2 text-body text-ink-muted">
                  {Tag.isTag(node) ? node.children.map((child, i) => render(child, i)) : render(node)}
                </p>
              ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// An overview written as a statement, a lead sentence and the rest: the statement on the left, the lead
// set large on the right, then a dot with a line (decorative) and the remaining text.
function renderOverview(section: Item[]) {
  const [heading, statement, lead, ...rest] = section;

  return (
    <div key={heading.index} className="mt-layout-section-gap rounded-card border border-line p-6">
      {render(heading.node)}
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>{render(statement.node)}</div>
        <div>
          <p className="font-serif text-heading font-normal text-ink">
            {(lead.node as Tag).children.map((child, i) =>
              Tag.isTag(child) && child.name === "accent" ? (
                <em key={i} className="text-accent">{child.children.map((part, j) => render(part, j))}</em>
              ) : (
                render(child, i)
              ),
            )}
          </p>
          <div aria-hidden="true" className="my-6 flex h-2 items-center">
            <span className="size-2 shrink-0 rounded-full bg-accent" />
            <span className="h-px flex-1 bg-line" />
          </div>
          {rest.map(({ node, index }) => render(node, index))}
        </div>
      </div>
    </div>
  );
}

// The text is split into sections at each heading, and the layout follows from what a section holds:
// "Outcome" closes the story on a filled accent card, all its text in canvas; a section with images puts the text beside them from lg.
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
            <div key={first.index} className="mt-layout-section-gap rounded-card bg-accent p-6 **:text-canvas">
              {draw(section)}
            </div>
          );
        }

        if (
          headed &&
          (first.node as Tag).name === "label" &&
          (first.node as Tag).children.join("").trim() === "Overview" &&
          images.length === 0 &&
          section.length > 3 &&
          !section.some(({ node }) => isStepHeading(node))
        ) {
          return renderOverview(section);
        }

        if (headed && images.length === 0 && section.filter(({ node }) => isStepHeading(node)).length > 1) {
          return renderPoints(section);
        }

        if (!headed || images.length === 0 || texts.length < 2) return draw(section);

        const tall = images.some(({ node }) => {
          const { width, height } = imageOf(node)!.attributes;
          return Number(height) > Number(width) * 1.5;
        });

        // Titled steps on the left, the images on the right: the process, and a solution shown as one composition.
        const name = (first.node as Tag).children.join("").trim();
        if (
          (name === "Design Process" || (name === "Design Solution" && images.length === 1)) &&
          texts.filter(({ node }) => isStepHeading(node)).length > 1
        ) {
          return renderProcess(section, images, texts);
        }

        const card = "mt-layout-section-gap rounded-card border border-line p-6";

        // Several images: the introduction on top, then one column per image with the text that follows it.
        // A subheading written before the first image titles each column above its image.
        if (images.length > 1) {
          const firstImage = section.indexOf(images[0]);
          const firstTitle = section.findIndex(({ node }) => isStepHeading(node));
          const titled = firstTitle !== -1 && firstTitle < firstImage;
          const start = titled ? firstTitle : firstImage;
          const columns: (typeof sections)[number][] = [];
          section.slice(start).forEach((item) => {
            if (titled ? isStepHeading(item.node) : imageOf(item.node)) columns.push([]);
            columns[columns.length - 1].push(item);
          });

          return (
            <div key={first.index} className={card}>
              {draw(section.slice(0, start))}
              <div className="mt-6 grid items-start gap-x-6 gap-y-8 md:grid-cols-2">
                {columns.map((column) =>
                  titled ? renderTitled(column) : <div key={column[0].index} className="group">{draw(column)}</div>,
                )}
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
