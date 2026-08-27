"use client";

import { useState } from "react";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-foreground"
        aria-label="Abrir menú"
      >
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {isOpen ? (
            <>
              <line x1="18" x2="6" y1="6" y2="18" />
              <line x1="6" x2="18" y1="6" y2="18" />
            </>
          ) : (
            <>
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </>
          )}
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-border shadow-lg">
          <nav className="flex flex-col p-4 gap-1">
            <a href="#inicio" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors">Inicio</a>
            <a href="#nosotros" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors">Nosotros</a>
            <a href="#servicios" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors">Servicios</a>
            <a href="#filosofia" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors">Filosofía</a>
            <a href="#alianzas" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors">Alianzas</a>
            <a href="#clientes" onClick={() => setIsOpen(false)} className="px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary rounded-lg transition-colors">Clientes</a>
          </nav>
        </div>
      )}
    </div>
  );
}
