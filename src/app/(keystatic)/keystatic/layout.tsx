import KeystaticApp from "./keystatic";

// The admin renders itself; the layout ignores `children` (the catch-all page is empty).
export default function KeystaticLayout() {
  return <KeystaticApp />;
}
