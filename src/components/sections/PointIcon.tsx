// Decorative line icons for titles that sit over a dot and line (paths follow Lucide, 24px grid).
const search = "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.3-4.3";

// Keyed by the whole title or its first word, in lower case. A title without an icon stays plain.
const icons: Record<string, string> = {
  discovery: search,
  selection: "M3 4h18l-7 8v7l-4 2v-9L3 4Z",
  booking: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  look: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  contact: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM22 7l-10 6L2 7",
  system: "M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5",
  design: "M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z",
  "design system": "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  build: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  publish: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
  architecture: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
  visual: "M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z",
  motion: "M6 3l14 9-14 9V3Z",
  "role-based": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  service: search,
  readable: "M12 2H2v10l10 10 10-10L12 2ZM7 7h.01",
  "a home page that follows parents\u2019 questions": "M3 10l9-7 9 7v11h-6v-7H9v7H3V10Z",
  "secondary button": "M4 4l7 17 2.5-7.5L21 11 4 4Z",
  understand: "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z",
  structure: "M3 3h18v18H3zM3 9h18M9 21V9",
  prototype: "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM12 18h.01",
  technology: "M4 5h16v11H4zM2 20h20",
  "personal interests": "M12 7v14M3 18H2V3h6a4 4 0 0 1 4 4 4 4 0 0 1 4-4h6v15h-7a3 3 0 0 0-3 3 3 3 0 0 0-3-3H3Z",
};

export function pointIcon(title: string): string | undefined {
  const key = title.trim().toLowerCase();
  return icons[key] ?? icons[key.split(" ")[0]];
}

export function PointIcon({ path }: { path: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 shrink-0 text-accent">
      <path d={path} />
    </svg>
  );
}
