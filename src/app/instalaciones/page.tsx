import React from 'react';
import { Card } from '@/components/Card';

export default function InstalacionesPage() {
  return (
    <>
      {/* Hero panorámico */}
      <section className="relative min-h-[70vh] bg-[var(--color-cream)] flex items-center">
        <div className="absolute inset-0 bg-[var(--color-silver)] bg-opacity-10">
          {/* Marco para imagen panorámica */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8">
              <p className="text-[var(--color-navy)] font-serif text-sm">
                Foto Hero: Vista panorámica del hípico
              </p>
              <p className="text-[var(--color-navy)] text-xs mt-2 font-light">
                Imagen amplia mostrando las instalaciones completas
              </p>
            </div>
          </div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-serif text-[var(--color-navy)] mb-6">
              Instalaciones Pensadas para Vos y Tu Caballo
            </h1>
            <p className="text-xl leading-relaxed text-[var(--color-navy)]">
              Contamos con infraestructura moderna y completa para garantizar 
              el mejor entrenamiento y el máximo confort.
            </p>
          </div>
        </div>
      </section>

      {/* Sección de instalaciones - Tarjetas alternando colores */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-16">
            
            {/* Pistas - Tarjeta Crema */}
            <Card variant="light" className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h2 className="font-serif text-xl text-[var(--color-navy)]">
                  Pistas de Entrenamiento
                </h2>
                
                <p className="text-lg leading-relaxed">
                  Dos pistas completas diseñadas para diferentes disciplinas y niveles de entrenamiento.
                </p>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Pista Principal de Arena</p>
                      <p className="text-sm font-light">60x40m - Iluminación nocturna LED - Riego automático</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Pista de Césped</p>
                      <p className="text-sm font-light">70x50m - Natural - Ideal para salto al aire libre</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Obstáculos Profesionales</p>
                      <p className="text-sm font-light">Set completo de salto regulable hasta 1.40m</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Marco para foto */}
              <div className="relative h-96 bg-[var(--color-silver)] bg-opacity-20 rounded-lg overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-[var(--color-navy)] font-serif text-xs">
                      Foto: Pista de arena o salto
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Boxes y Paddocks - Tarjeta Azul oscuro */}
            <Card variant="dark" className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Marco para foto - primero en mobile, después en desktop */}
              <div className="relative h-96 bg-[var(--color-cream)] bg-opacity-10 rounded-lg overflow-hidden lg:order-first order-last">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-[var(--color-cream)] font-serif text-xs">
                      Foto: Boxes / Establos
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 text-[var(--color-cream)]">
                <h2 className="font-serif text-xl">
                  Boxes y Paddocks
                </h2>
                
                <p className="text-lg leading-relaxed opacity-90">
                  Espacios amplios y cómodos donde cada caballo recibe el cuidado que merece.
                </p>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">24 Boxes Individuales</p>
                      <p className="text-sm font-light opacity-80">3.5x3.5m - Ventilación natural - Cama de viruta renovada diariamente</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Paddocks al Aire Libre</p>
                      <p className="text-sm font-light opacity-80">Rotación diaria - Pastura natural - Bebederos automáticos</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Sala de Guardado</p>
                      <p className="text-sm font-light opacity-80">Lockers individuales para monturas y accesorios</p>
                    </div>
                  </li>
                </ul>
              </div>
            </Card>

            {/* Club House - Tarjeta Crema */}
            <Card variant="light" className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h2 className="font-serif text-xl text-[var(--color-navy)]">
                  Club House y Área Social
                </h2>
                
                <p className="text-lg leading-relaxed">
                  Un espacio de encuentro para la comunidad ecuestre del hípico.
                </p>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Confitería y Comedor</p>
                      <p className="text-sm font-light">Servicio de cafetería - Mesas amplias - WiFi gratuito</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Vestuarios y Duchas</p>
                      <p className="text-sm font-light">Instalaciones modernas - Agua caliente - Lockers de día</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Zona de Descanso</p>
                      <p className="text-sm font-light">Sillones cómodos - Vista a las pistas - Ideal para familias</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="relative h-96 bg-[var(--color-silver)] bg-opacity-20 rounded-lg overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-[var(--color-navy)] font-serif text-xs">
                      Foto: Club house / área social
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Servicios adicionales - Tarjeta Azul */}
            <Card variant="dark" className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="relative h-96 bg-[var(--color-cream)] bg-opacity-10 rounded-lg overflow-hidden lg:order-first order-last">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-[var(--color-cream)] font-serif text-xs">
                      Foto: Servicios veterinarios/herrería
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 text-[var(--color-cream)]">
                <h2 className="font-serif text-xl">
                  Servicios Profesionales
                </h2>
                
                <p className="text-lg leading-relaxed opacity-90">
                  Atención integral para el bienestar y rendimiento de tu caballo.
                </p>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Veterinaria Permanente</p>
                      <p className="text-sm font-light opacity-80">Consultas - Vacunación - Emergencias 24/7</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Herrería Profesional</p>
                      <p className="text-sm font-light opacity-80">Visitas quincenales - Herrado tradicional y ortopédico</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Caminador Mecánico</p>
                      <p className="text-sm font-light opacity-80">Ejercicio controlado - Recuperación post-lesión</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] text-xl mt-1">✓</span>
                    <div>
                      <p className="font-semibold">Alimentación Balanceada</p>
                      <p className="text-sm font-light opacity-80">Planes nutricionales personalizados - Heno premium</p>
                    </div>
                  </li>
                </ul>
              </div>
            </Card>

          </div>
        </div>
      </section>

      {/* Galería full-width */}
      <section className="section-padding bg-[var(--color-cream)]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-serif text-[var(--color-navy)] mb-4">
              Detalles que Marcan la Diferencia
            </h2>
            <p className="text-lg">
              Cuidado, elegancia y tradición en cada rincón
            </p>
          </div>

          {/* Grid de 6 fotos */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              'Establos ordenados',
              'Detalles de monturas',
              'Trofeos y premios',
              'Banderines',
              'Cuero y madera',
              'Detalles de metal'
            ].map((item, idx) => (
              <div 
                key={idx}
                className="relative h-64 bg-[var(--color-silver)] bg-opacity-20 rounded-lg overflow-hidden transition-luxury hover:scale-105 cursor-pointer"
              >
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <div className="text-center">
                    <p className="text-[var(--color-navy)] font-serif text-xs">
                      {item}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--color-navy)] text-[var(--color-cream)] py-20">
        <div className="container-custom text-center space-y-6">
          <h2 className="font-serif text-3xl md:text-4xl">
            ¿Querés conocer nuestras instalaciones?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Agendá una visita guiada y descubrí por qué Del Cirsee es diferente
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contacto"
              className="inline-block px-8 py-4 rounded-md font-medium tracking-luxury uppercase text-sm transition-luxury cursor-pointer text-center bg-transparent text-[var(--color-cream)] border-2 border-[var(--color-cream)] hover:bg-[var(--color-cream)] hover:text-[var(--color-navy)]"
            >
              Agendar Visita
            </a>
            <a 
              href="tel:+5491112345678"
              className="inline-block px-8 py-4 rounded-md font-medium tracking-luxury uppercase text-sm transition-luxury cursor-pointer text-center bg-[var(--color-cream)] text-[var(--color-navy)] border-2 border-[var(--color-silver)] hover:border-[var(--color-navy)]"
            >
              Llamar Ahora
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
