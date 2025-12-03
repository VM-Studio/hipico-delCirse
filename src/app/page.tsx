import React from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export default function Home() {
  return (
    <>
      {/* Hero Principal - Diseño con rectángulo azul */}
      <section className="relative min-h-screen bg-white flex items-center">
        {/* Rectángulo azul horizontal (franja angosta) que atraviesa de izquierda a derecha */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[350px]" style={{ backgroundColor: 'rgba(0, 33, 71, 0.85)' }}></div>
        
        {/* Contenido */}
        <div className="relative z-10 w-full py-20">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[350px]">
              
              {/* Lado Izquierdo - Texto */}
              <div className="text-white py-16">
                <h1 className="font-serif text-white mb-6">
                  Hípico Del Cirsee
                </h1>
                <p className="text-xl leading-relaxed text-[var(--color-cream)] mb-8 max-w-lg">
                  Un espacio dedicado a la equitación de calidad, con instalaciones de primer nivel 
                  y profesionales comprometidos con tu desarrollo ecuestre.
                </p>
                <a
                  href="/contacto"
                  className="inline-block bg-black text-white px-6 py-2.5 text-sm hover:bg-gray-800 transition-colors font-medium"
                >
                  Agendar una visita
                </a>
              </div>

              {/* Lado Derecho - Imágenes */}
              <div className="flex justify-start items-center gap-6 py-16 pl-8 pt-32">
                {/* Imagen principal */}
                <div className="w-full max-w-lg h-[450px] rounded-lg overflow-hidden">
                  <img 
                    src="/hero1.png" 
                    alt="Hípico Del Cirsee" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Imagen pequeña del lado derecho */}
                <div className="flex-shrink-0">
                  <img 
                    src="/heromini.png" 
                    alt="Mini hero" 
                    className="w-32 h-32 object-contain rounded-lg"
                    style={{
                      animation: 'flip-page 4s ease-in-out infinite',
                      transformStyle: 'preserve-3d'
                    }}
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Sección: Qué Ofrecemos */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-serif text-[var(--color-navy)] mb-4">
              Qué Ofrecemos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Descubrí todas las actividades y servicios que tenemos para vos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Clases para Niños */}
            <div className="group">
              <div className="relative overflow-hidden rounded-lg mb-4 h-64">
                <img 
                  src="/actividad-ninos.jpg" 
                  alt="Clases para Niños" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>
              </div>
              <h3 className="font-serif text-xl text-[var(--color-navy)] mb-2">
                Clases para Niños
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Introducción a la equitación en un entorno lúdico y seguro, donde aprenden jugando y ganan confianza.
              </p>
            </div>

            {/* Clases para Adultos */}
            <div className="group">
              <div className="relative overflow-hidden rounded-lg mb-4 h-64">
                <img 
                  src="/actividad-adultos.jpg" 
                  alt="Clases para Adultos" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>
              </div>
              <h3 className="font-serif text-xl text-[var(--color-navy)] mb-2">
                Clases para Adultos
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Aptas para todos los niveles. Foco en técnica, confianza y vínculo con el caballo.
              </p>
            </div>

            {/* Salto y Adiestramiento */}
            <div className="group">
              <div className="relative overflow-hidden rounded-lg mb-4 h-64">
                <img 
                  src="/actividad-salto.jpg" 
                  alt="Salto y Adiestramiento" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>
              </div>
              <h3 className="font-serif text-xl text-[var(--color-navy)] mb-2">
                Salto y Adiestramiento
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ejercicios al trote y galope para aprender la técnica del salto, coordinación, equilibrio y confianza.
              </p>
            </div>

            {/* Pensión de Caballos */}
            <div className="group">
              <div className="relative overflow-hidden rounded-lg mb-4 h-64">
                <img 
                  src="/actividad-pension.jpg" 
                  alt="Pensión de Caballos" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>
              </div>
              <h3 className="font-serif text-xl text-[var(--color-navy)] mb-2">
                Pensión de Caballos
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Cuidado profesional y atención personalizada para tu caballo en instalaciones de primer nivel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Sobre Nosotros */}
      <section className="section-padding bg-white" style={{ marginBottom: '8rem' }}>
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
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
