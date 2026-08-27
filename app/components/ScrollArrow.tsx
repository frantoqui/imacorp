"use client";

export function ScrollArrow({ targetId }: { targetId: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30 transition-colors animate-bounce"
      aria-label="Siguiente sección"
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </a>
  );
}

export function ScrollArrowDark({ targetId }: { targetId: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/20 text-[var(--primary)] hover:bg-[var(--primary)]/20 transition-colors animate-bounce"
      aria-label="Siguiente sección"
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </a>
  );
}
