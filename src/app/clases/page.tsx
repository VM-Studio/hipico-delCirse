import React from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export default function ClasesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] bg-[var(--color-cream)] flex items-center">
        <div className="absolute inset-0 bg-[var(--color-silver)] bg-opacity-10">
          {/* Marco para imagen de fondo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8">
              <p className="text-[var(--color-navy)] font-serif text-sm">
                Foto Hero: Clase en curso - niños/jóvenes montando
              </p>
            </div>
          </div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-serif text-[var(--color-navy)] mb-6">
              Clases Ecuestres para Todos los Niveles
            </h1>
            <p className="text-xl leading-relaxed text-[var(--color-navy)]">
              Desde tu primera monta hasta el perfeccionamiento técnico. 
              Ofrecemos iniciación, salto, doma y entrenamiento competitivo.
            </p>
          </div>
        </div>
      </section>

      {/* Tipos de clases - Tarjetas premium */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-serif text-[var(--color-navy)] mb-4">
              Nuestras Clases
            </h2>
            <p className="text-lg">
              Elegí el programa que mejor se adapte a tus objetivos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Iniciación */}
            <Card variant="light">
              <div className="space-y-6">
                <h3 className="font-serif text-xl text-[var(--color-navy)]">
                  Iniciación
                </h3>

                <p className="leading-relaxed">
                  Tus primeros pasos en el mundo ecuestre. Aprendé las bases de la equitación 
                  en un ambiente seguro y divertido.
                </p>

                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Edad mínima: 5 años</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Clases grupales de 45 minutos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Caballos mansos especialmente seleccionados</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Incluye equipamiento (casco y chaleco)</span>
                  </li>
                </ul>

                <Button variant="primary" href="/contacto">
                  Consultar Horarios
                </Button>
              </div>
            </Card>

            {/* Perfeccionamiento */}
            <Card variant="light">
              <div className="space-y-6">
                <h3 className="font-serif text-xl text-[var(--color-navy)]">
                  Perfeccionamiento
                </h3>

                <p className="leading-relaxed">
                  Mejorá tu técnica y avanzá hacia niveles más complejos. 
                  Incluye trabajo de salto y doma básica.
                </p>

                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Para jinetes con experiencia básica</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Clases de 60 minutos (individuales o grupales)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Introducción al salto de obstáculos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Trabajo en pista cubierta y al aire libre</span>
                  </li>
                </ul>

                <Button variant="primary" href="/contacto">
                  Consultar Horarios
                </Button>
              </div>
            </Card>

            {/* Clases para niños */}
            <Card variant="light">
              <div className="space-y-6">
                <h3 className="font-serif text-xl text-[var(--color-navy)]">
                  Clases para Niños
                </h3>

                <p className="leading-relaxed">
                  Programa especialmente diseñado para los más pequeños. 
                  Aprenden jugando en un entorno supervisado.
                </p>

                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Grupos reducidos (máximo 4 niños)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Actividades lúdicas y educativas</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Cuidado del caballo y valores ecuestres</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Seguimiento personalizado del progreso</span>
                  </li>
                </ul>

                <Button variant="primary" href="/contacto">
                  Consultar Horarios
                </Button>
              </div>
            </Card>

            {/* Entrenamiento competitivo */}
            <Card variant="dark">
              <div className="space-y-6">
                <h3 className="font-serif text-xl text-[var(--color-cream)]">
                  Entrenamiento Competitivo
                </h3>

                <p className="leading-relaxed text-[var(--color-cream)] opacity-90">
                  Para jinetes que buscan competir a nivel amateur o profesional. 
                  Preparación integral para concursos.
                </p>

                <ul className="space-y-3 text-[var(--color-cream)]">
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Plan personalizado según objetivos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Entrenamiento técnico y táctico</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Acompañamiento en concursos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[var(--color-silver)] mt-1">✓</span>
                    <span>Análisis de video y corrección postural</span>
                  </li>
                </ul>

                <Button variant="outline" href="/contacto">
                  Consultar Plan Competitivo
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Metodología y Seguridad */}
      <section className="section-padding bg-[var(--color-cream)]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Columna izquierda: Lista de puntos */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-[var(--color-navy)] underline-luxury mb-6">
                  Nuestra Metodología y Seguridad
                </h2>
                <p className="text-lg leading-relaxed mb-8">
                  En Del Cirsee, la seguridad y el bienestar de nuestros alumnos 
                  es nuestra máxima prioridad.
                </p>
              </div>

              <div className="space-y-6">
                <Card variant="light">
                  <h4 className="font-serif text-lg text-[var(--color-navy)] mb-2">
                    Profesores Certificados
                  </h4>
                  <p className="text-sm">
                    Todo nuestro equipo está certificado y tiene años de experiencia en docencia ecuestre.
                  </p>
                </Card>
                
                <Card variant="light">
                  <h4 className="font-serif text-lg text-[var(--color-navy)] mb-2">
                    Equipamiento Obligatorio
                  </h4>
                  <p className="text-sm">
                    Casco y chaleco protector son obligatorios en todas las clases. Los proporcionamos si no tenés.
                  </p>
                </Card>
                
                <Card variant="light">
                  <h4 className="font-serif text-lg text-[var(--color-navy)] mb-2">
                    Caballos Entrenados
                  </h4>
                  <p className="text-sm">
                    Cada caballo está cuidadosamente seleccionado y entrenado para el nivel de sus jinetes.
                  </p>
                </Card>
              </div>
            </div>

            {/* Columna derecha: Foto */}
            <div className="relative h-[600px] bg-[var(--color-silver)] bg-opacity-20 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="text-[var(--color-navy)] font-serif text-sm">
                    Foto: Profesor ajustando equipo a alumno
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--color-navy)] text-[var(--color-cream)] py-20">
        <div className="container-custom text-center space-y-6">
          <h2 className="font-serif text-3xl md:text-4xl">
            ¿Listo para tu primera clase?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Contactanos y reservá tu clase de prueba sin compromiso
          </p>
          <Button variant="outline" href="/contacto">
            Reservar Clase de Prueba
          </Button>
        </div>
      </section>
    </>
  );
}
