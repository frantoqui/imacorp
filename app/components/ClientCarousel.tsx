"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

const clientLogos = [
  "/images/clients/client-1.jpg",
  "/images/clients/client-2.jpg",
  "/images/clients/client-3.jpg",
  "/images/clients/client-4.jpg",
  "/images/clients/client-5.jpg",
  "/images/clients/client-6.jpg",
  "/images/clients/client-7.jpg",
  "/images/clients/client-8.jpg",
  "/images/clients/client-9.jpg",
  "/images/clients/client-10.jpg",
  "/images/clients/client-11.jpg",
  "/images/clients/client-12.jpg",
  "/images/clients/client-13.jpg",
];

export function ClientCarousel() {
  const [current, setCurrent] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);

  useEffect(() => {
    const updateItems = () => setItemsPerPage(window.innerWidth < 640 ? 2 : 4);
    updateItems();
    window.addEventListener("resize", updateItems);
    return () => window.removeEventListener("resize", updateItems);
  }, []);

  const totalPages = Math.ceil(clientLogos.length / itemsPerPage);

  useEffect(() => {
    setCurrent(0);
  }, [itemsPerPage]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % totalPages);
  }, [totalPages]);

  const prev = () => {
    setCurrent((c) => (c - 1 + totalPages) % totalPages);
  };

  useEffect(() => {
    const interval = setInterval(next, 4000);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {Array.from({ length: totalPages }).map((_, pageIdx) => (
            <div
              key={pageIdx}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 min-w-full px-1"
            >
              {clientLogos
                .slice(pageIdx * itemsPerPage, pageIdx * itemsPerPage + itemsPerPage)
                .map((logo, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl p-4 flex items-center justify-center h-28 shadow-sm border border-[var(--border)]"
                  >
                    <Image
                      src={logo}
                      alt={`Cliente ${pageIdx * itemsPerPage + i + 1}`}
                      width={160}
                      height={80}
                      className="max-h-16 w-auto object-contain"
                    />
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={prev}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-5 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-[var(--foreground)] hover:bg-[var(--secondary)] transition-colors"
        aria-label="Anterior"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      <button
        onClick={next}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-5 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-[var(--foreground)] hover:bg-[var(--secondary)] transition-colors"
        aria-label="Siguiente"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <div className="flex justify-center gap-2 mt-6">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              i === current ? "bg-[var(--primary)]" : "bg-[var(--border)]"
            }`}
            aria-label={`Página ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
