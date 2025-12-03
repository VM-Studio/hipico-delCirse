import React from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export default function Home() {
  return (
    <>
      {/* Hero Principal */}
      <section className="relative min-h-screen bg-[var(--color-cream)] flex items-center">
        <div className="absolute inset-0 bg-[var(--color-silver)] bg-opacity-10">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8">
              <p className="text-[var(--color-navy)] font-serif text-sm">
                Foto Hero: Jinete saltando/Paisaje del hípico
              </p>
            </div>
          </div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-serif text-[var(--color-navy)] mb-6">
              Hípico Del Cirsee
            </h1>
            <p className="text-xl leading-relaxed text-[var(--color-navy)] mb-8">
              Un espacio dedicado a la equitación de calidad, con instalaciones de primer nivel 
              y profesionales comprometidos con tu desarrollo ecuestre.
            </p>
            <div className="flex gap-4">
              <Button variant="primary" href="/contacto">
                Agendar una Visita
              </Button>
              <Button variant="secondary" href="/clases">
                Conocer Clases
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Nosotros */}
      <section className="section-padding bg-white" style={{ marginBottom: '8rem' }}>
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-[var(--color-navy)] mb-6">
              Sobre Nosotros
            </h2>
            <p className="text-lg leading-relaxed mb-6">
              En Del Cirsee creemos que la equitación es más que un deporte: es una filosofía de vida. 
              Combinamos instalaciones modernas con un equipo de profesionales apasionados, 
              ofreciendo un ambiente cálido y exigente para jinetes de todos los niveles.
            </p>
            <p className="text-lg leading-relaxed">
              Desde iniciación hasta competencias nacionales, acompañamos a cada jinete en su camino, 
              priorizando el bienestar del caballo y el crecimiento personal.
            </p>
          </div>
        </div>
      </section>

      {/* Pilares (sin iconos) */}
      <section className="section-padding bg-[var(--color-cream)]" style={{ marginBottom: '8rem' }}>
        <div className="container-custom">
          <h2 className="font-serif text-[var(--color-navy)] text-center mb-12">
            Nuestros Pilares
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card variant="light">
              <h3 className="font-serif text-lg text-[var(--color-navy)] mb-4">
                Entrenamiento Personalizado
              </h3>
              <p className="text-sm leading-relaxed">
                Planes diseñados específicamente para tus objetivos, desde iniciación hasta competencia de alto nivel.
              </p>
            </Card>
            
            <Card variant="light">
              <h3 className="font-serif text-lg text-[var(--color-navy)] mb-4">
                Cuidado Integral
              </h3>
              <p className="text-sm leading-relaxed">
                Veterinaria, herrería y nutrición. Cada caballo recibe atención profesional diaria.
              </p>
            </Card>
            
            <Card variant="light">
              <h3 className="font-serif text-lg text-[var(--color-navy)] mb-4">
                Ambiente Seguro
              </h3>
              <p className="text-sm leading-relaxed">
                Instalaciones modernas y protocolos estrictos para garantizar la seguridad de jinetes y caballos.
              </p>
            </Card>
            
            <Card variant="light">
              <h3 className="font-serif text-lg text-[var(--color-navy)] mb-4">
                Preparación para Concursos
              </h3>
              <p className="text-sm leading-relaxed">
                Entrenamiento competitivo con profesionales que conocen el circuito nacional.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Bloque destacado Concursos y Clases */}
      <section className="section-padding bg-white" style={{ marginBottom: '8rem' }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Tarjeta Concursos */}
            <Card variant="dark">
              <h3 className="font-serif text-2xl mb-4">
                Concursos y Calendario 2025
              </h3>
              <p className="text-base leading-relaxed opacity-90 mb-6">
                Participamos y organizamos competencias durante todo el año. 
                Desde eventos internos hasta concursos nacionales de salto y doma.
              </p>
              <Button variant="outline" href="/concursos">
                Ver Próximos Concursos
              </Button>
            </Card>

            {/* Tarjeta Clases */}
            <Card variant="light">
              <h3 className="font-serif text-2xl text-[var(--color-navy)] mb-4">
                Clases para Todos los Niveles
              </h3>
              <p className="text-base leading-relaxed text-[var(--color-navy)] mb-6">
                Desde tu primera monta hasta el perfeccionamiento técnico. 
                Clases grupales, individuales y entrenamiento competitivo.
              </p>
              <Button variant="primary" href="/clases">
                Ver Tipos de Clases
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Galería de momentos */}
      <section className="section-padding bg-[var(--color-cream)]" style={{ marginBottom: '8rem' }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-serif text-[var(--color-navy)] mb-4">
              Momentos Del Cirsee
            </h2>
            <p className="text-lg">
              Cada día es una nueva historia en nuestro hípico
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div 
                key={item}
                className="relative h-80 bg-[var(--color-silver)] bg-opacity-20 rounded-lg overflow-hidden transition-luxury hover:shadow-lg cursor-pointer"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-[var(--color-navy)] font-serif text-sm">
                      Foto {item}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Final */}
      <section className="bg-[var(--color-navy)] text-[var(--color-cream)] section-padding">
        <div className="container-custom text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            ¿Listo para empezar a montar con nosotros?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
            Vení a conocer nuestras instalaciones y descubrí por qué Del Cirsee 
            es el lugar ideal para tu pasión ecuestre.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" href="/contacto">
              Contactanos Ahora
            </Button>
            <Button variant="secondary" href="/instalaciones">
              Ver Instalaciones
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
