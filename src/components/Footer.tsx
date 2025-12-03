import React from 'react';
import Link from 'next/link';
import { Button } from './Button';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--color-cream)] text-[var(--color-navy)] border-t border-[var(--color-silver)] mt-20">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Columna 1: Contacto directo */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl text-[var(--color-navy)] underline-luxury font-bold">
              Contacto
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-[var(--color-navy)] text-xl">📞</span>
                <div>
                  <p className="font-medium text-[var(--color-navy)]">Teléfono</p>
                  <a href="tel:+5491112345678" className="text-[var(--color-navy)] hover:text-[var(--color-silver)] transition-luxury">
                    +54 9 11 1234-5678
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-[var(--color-navy)] text-xl">✉️</span>
                <div>
                  <p className="font-medium text-[var(--color-navy)]">Email</p>
                  <a href="mailto:info@hipicodelcirsee.com" className="text-[var(--color-navy)] hover:text-[var(--color-silver)] transition-luxury">
                    info@hipicodelcirsee.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-[var(--color-navy)] text-xl">📍</span>
                <div>
                  <p className="font-medium text-[var(--color-navy)]">Dirección</p>
                  <p className="text-[var(--color-navy)]">
                    Ruta Provincial 23, Km 15<br />
                    Buenos Aires, Argentina
                  </p>
                </div>
              </div>
            </div>
            
            <div className="pt-4">
              <Button variant="primary" href="/contacto">
                Hablemos de tu próximo entrenamiento
              </Button>
            </div>
          </div>

          {/* Columna 2: Identidad del hípico */}
          <div className="flex flex-col items-center text-center space-y-6">
            <div>
              <h3 className="font-serif text-xl text-[var(--color-navy)] mb-2">
                Hípico Del Cirsee
              </h3>
              <p className="text-[var(--color-navy)] italic font-light text-sm">
                "Elegancia y pasión por el deporte ecuestre"
              </p>
            </div>
            
            {/* Redes sociales */}
            <div className="flex gap-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-md bg-[var(--color-navy)] text-[var(--color-cream)] hover:bg-[var(--color-silver)] transition-luxury text-sm font-medium"
                aria-label="Instagram"
              >
                Instagram
              </a>
              
              <a 
                href="https://wa.me/5491112345678" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-md bg-[var(--color-navy)] text-[var(--color-cream)] hover:bg-[var(--color-silver)] transition-luxury text-sm font-medium"
                aria-label="WhatsApp"
              >
                WhatsApp
              </a>
              
              <a 
                href="https://tiktok.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-md bg-[var(--color-navy)] text-[var(--color-cream)] hover:bg-[var(--color-silver)] transition-luxury text-sm font-medium"
                aria-label="TikTok"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Columna 3: Links rápidos */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-[var(--color-navy)] underline-luxury">
              Navegación
            </h3>
            <nav className="flex flex-col gap-3">
              <Link href="/" className="text-[var(--color-navy)] hover:text-[var(--color-silver)] transition-luxury font-medium">
                Inicio
              </Link>
              <Link href="/concursos" className="text-[var(--color-navy)] hover:text-[var(--color-silver)] transition-luxury font-medium">
                Concursos
              </Link>
              <Link href="/clases" className="text-[var(--color-navy)] hover:text-[var(--color-silver)] transition-luxury font-medium">
                Clases
              </Link>
              <Link href="/instalaciones" className="text-[var(--color-navy)] hover:text-[var(--color-silver)] transition-luxury font-medium">
                Instalaciones
              </Link>
              <Link href="/contacto" className="text-[var(--color-navy)] hover:text-[var(--color-silver)] transition-luxury font-medium">
                Contacto
              </Link>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-[var(--color-silver)] text-center">
          <p className="text-[var(--color-navy)] text-sm font-light">
            © {new Date().getFullYear()} Hípico Del Cirsee. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};
