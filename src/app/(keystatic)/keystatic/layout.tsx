import KeystaticApp from "./keystatic";

// The admin renders itself; the layout ignores `children` (the catch-all page is empty).
// In production it uses GitHub storage: editing needs a GitHub sign-in with write access.
export default function KeystaticLayout() {
  return <KeystaticApp />;
}
