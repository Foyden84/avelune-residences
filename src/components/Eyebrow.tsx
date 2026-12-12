export default function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] md:text-[12px] ${
        light ? "text-white/85" : "text-sea-deep"
      }`}
    >
      <span aria-hidden="true" className={`h-px w-8 ${light ? "bg-white/60" : "bg-sea-deep/50"}`} />
      {children}
    </p>
  );
}
