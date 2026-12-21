import Markdoc, { Tag, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import { createElement, type ReactNode } from "react";

import type { WorkImage } from "@/lib/work";

// Width of a body image: the page container, but never wider than max-w-case-media (960px).
const imageSizes =
  "(min-width: 1120px) 960px, (min-width: 1024px) calc(100vw - 160px), calc(100vw - 48px)";

// Every element after the first gets space above it; headings get more.
const text = "mt-4 first:mt-0 max-w-lead";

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
        <figure key={key} className="my-8 max-w-case-media first:mt-0">
          <Image
            src={attr(node, "src")}
            width={width}
            height={height}
            alt={attr(node, "alt")}
            sizes={imageSizes}
            className="h-auto w-full rounded-card"
          />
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
      return <strong key={key}>{children}</strong>;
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
export function CaseBody({ body, images }: { body: string; images: Record<string, WorkImage> }) {
  const tree = Markdoc.transform(Markdoc.Ast.fromJSON(body) as Node);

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

  return <div className="flex flex-col">{render(tree)}</div>;
}
