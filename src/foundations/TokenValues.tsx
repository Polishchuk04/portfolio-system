import { ColorItem } from '@storybook/addon-docs/blocks';
import { useRef, useSyncExternalStore } from 'react';

// Values are read from the page's CSS, so they follow @theme and its media queries.
function subscribe(onChange: () => void) {
  window.addEventListener('resize', onChange);
  return () => window.removeEventListener('resize', onChange);
}

const readVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function useCssVar(name: string) {
  return useSyncExternalStore(subscribe, () => readVar(name), () => '');
}

export function Color({ name, subtitle }: { name: string; subtitle: string }) {
  const hex = useCssVar(`--color-${name}`).toUpperCase();
  return (
    <ColorItem title={name} subtitle={subtitle} colors={{ [hex]: `var(--color-${name})` }} />
  );
}

export function TextStyle({ name, className }: { name: string; className: string }) {
  const size = useCssVar(`--${name}`);
  const lineHeight = useCssVar(`--${name}--line-height`);
  const weight = useCssVar(`--${name}--font-weight`);
  return (
    <div className="flex flex-col gap-2">
      <div className="font-sans text-caption text-ink-muted">
        {name} · {size} · line-height {lineHeight} · font-weight {weight}
      </div>
      <div className={className}>Portfolio design system</div>
    </div>
  );
}

export function TokenLabel({ name, variable }: { name: string; variable: string }) {
  const value = useCssVar(variable);
  return (
    <span>
      {name} · {value}
    </span>
  );
}

export function SpacingStep({ step, className }: { step: number; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Measured from the rendered square: Tailwind has no variable per step.
  const width = useSyncExternalStore(subscribe, () => ref.current?.offsetWidth ?? 0, () => 0);
  return (
    <div className="flex flex-col items-center gap-2">
      <div ref={ref} className={`${className} bg-accent`} />
      <span>
        {step} · {width}px
      </span>
    </div>
  );
}
