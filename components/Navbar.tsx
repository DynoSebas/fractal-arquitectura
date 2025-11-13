"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/portafolio", label: "Portafolio" },
    { href: "/sobre-nosotros", label: "Sobre Nosotros" },
    { href: "/contactanos", label: "Contáctanos" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[var(--color-primary)]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-36">
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <Logo showSubtitle={false} size="xxlarge" />
          </Link>
          
          <div className="hidden md:flex space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-secondary)]/70 hover:text-[var(--color-primary)]"
                }`}
                style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors"
            aria-label="Menu"
          >
            {isMenuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-[var(--color-primary)]/30">
          <div className="px-6 pt-4 pb-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 text-sm font-medium tracking-wide uppercase transition-colors ${
                  pathname === link.href
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-secondary)]/70 hover:text-[var(--color-primary)]"
                }`}
                style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
