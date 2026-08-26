import { WaveGlyph } from "@/components/WaveGlyph";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-mark ${className}`.trim()} aria-hidden="true">
      <WaveGlyph strokeWidth={1.45} />
    </span>
  );
}
