import { Inter, Playfair_Display } from "next/font/google";

// Обидва шрифти варіативні, тому насиченість окремо не задається.
export const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export const playfairDisplay = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair-display",
});
