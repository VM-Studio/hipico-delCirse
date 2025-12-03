'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Concursos', href: '/concursos' },
    { label: 'Clases', href: '/clases' },
    { label: 'Instalaciones', href: '/instalaciones' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 shadow-lg transition-luxury" style={{ backgroundColor: 'rgba(0, 33, 71, 0.85)' }}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="hover:opacity-80 transition-luxury">
            <img 
              src="/navbar1.png" 
              alt="Del Cirse" 
              className="h-16"
            />
          </Link>

          {/* Menu Desktop - Links a la derecha + Botón */}
          <div className="hidden lg:flex items-center gap-10">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[var(--color-cream)] hover:opacity-80 transition-luxury uppercase text-sm tracking-luxury font-medium"
              >
                {item.label}
              </Link>
            ))}
            
            <a
              href="/contacto"
              className="inline-block bg-black text-white px-6 py-2.5 text-sm hover:bg-gray-800 transition-colors font-medium"
            >
              Contacto
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-[var(--color-cream)] p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[var(--color-navy)] border-t border-[var(--color-silver)] pb-4">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-3 text-[var(--color-cream)] hover:text-[var(--color-silver)] transition-luxury uppercase text-sm tracking-luxury"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4">
              <Button variant="secondary" href="/contacto">
                Agendar Visita
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
