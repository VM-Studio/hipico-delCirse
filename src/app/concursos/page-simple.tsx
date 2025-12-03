'use client';

import React, { useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

type FilterType = 'todos' | 'proximos' | 'pasados' | 'internos' | 'externos';

interface Concurso {
  id: number;
  nombre: string;
  fecha: string;
  categorias: string[];
  tipo: 'interno' | 'externo';
  lugar: string;
  estado: 'proximo' | 'pasado';
}

const concursosMock: Concurso[] = [
  {
    id: 1,
    nombre: 'Copa Primavera Del Cirsee',
    fecha: '15 de Marzo, 2025',
    categorias: ['Escuela', 'Children', 'Amateur'],
    tipo: 'interno',
    lugar: 'Hípico Del Cirsee',
    estado: 'proximo'
  },
  {
    id: 2,
    nombre: 'Torneo Nacional de Salto',
    fecha: '22 de Abril, 2025',
    categorias: ['Amateur', 'Pre-Intermedia', 'Intermedia'],
    tipo: 'externo',
    lugar: 'Club Hípico San Jorge',
    estado: 'proximo'
  },
  {
    id: 3,
    nombre: 'Copa de Invierno',
    fecha: '10 de Junio, 2025',
    categorias: ['Escuela', 'Children', 'Amateur'],
    tipo: 'interno',
    lugar: 'Hípico Del Cirsee',
    estado: 'proximo'
  },
  {
    id: 4,
    nombre: 'Clásico de Otoño',
    fecha: '5 de Noviembre, 2024',
    categorias: ['Todas las categorías'],
    tipo: 'interno',
    lugar: 'Hípico Del Cirsee',
    estado: 'pasado'
  }
];

export default function ConcursosPage() {
  const [filtro, setFiltro] = useState<FilterType>('todos');

  const concursosFiltrados = concursosMock.filter(concurso => {
    if (filtro === 'todos') return true;
    if (filtro === 'proximos') return concurso.estado === 'proximo';
    if (filtro === 'pasados') return concurso.estado === 'pasado';
    if (filtro === 'internos') return concurso.tipo === 'interno';
    if (filtro === 'externos') return concurso.tipo === 'externo';
    return true;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] bg-[var(--color-cream)] flex items-center">
        <div className="absolute inset-0 bg-[var(--color-silver)] bg-opacity-10">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8">
              <p className="text-[var(--color-navy)] font-serif text-sm">
                Foto Hero: Pista de salto o entrega de premios
              </p>
            </div>
          </div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-serif text-[var(--color-navy)] mb-6">
              Concursos y Calendario
            </h1>
            <p className="text-xl leading-relaxed text-[var(--color-navy)]">
              Organizamos y participamos en competencias durante todo el año. 
              Desde eventos internos hasta concursos nacionales de salto y doma.
            </p>
          </div>
        </div>
      </section>

      {/* Filtros */}
      <section className="section-padding bg-white" style={{ marginBottom: '6rem' }}>
        <div className="container-custom">
          <div className="flex flex-wrap gap-4 justify-center mb-16">
            {[
              { value: 'todos' as FilterType, label: 'Todos' },
              { value: 'proximos' as FilterType, label: 'Próximos' },
              { value: 'pasados' as FilterType, label: 'Pasados' },
              { value: 'internos' as FilterType, label: 'Internos' },
              { value: 'externos' as FilterType, label: 'Externos' }
            ].map((btn) => (
              <button
                key={btn.value}
                onClick={() => setFiltro(btn.value)}
                className={`px-8 py-4 rounded-md font-medium uppercase text-sm tracking-luxury transition-luxury ${
                  filtro === btn.value
                    ? 'bg-[var(--color-navy)] text-[var(--color-cream)]'
                    : 'bg-[var(--color-cream)] text-[var(--color-navy)] border border-[var(--color-silver)] hover:border-[var(--color-navy)]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Listado de concursos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {concursosFiltrados.map((concurso) => (
              <Card key={concurso.id} variant="light">
                {/* Badge de estado */}
                <div className="mb-6">
                  <span className={`inline-block px-6 py-2 rounded-full text-xs font-medium tracking-luxury uppercase ${
                    concurso.estado === 'proximo' 
                      ? 'bg-[var(--color-navy)] text-[var(--color-cream)]' 
                      : 'bg-[var(--color-silver)] text-[var(--color-navy)]'
                  }`}>
                    {concurso.estado === 'proximo' ? 'Próximo' : 'Finalizado'}
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-[var(--color-navy)] mb-4">
                  {concurso.nombre}
                </h3>

                <div className="space-y-4 mb-8">
                  <div>
                    <p className="font-medium text-lg">{concurso.fecha}</p>
                  </div>

                  <div>
                    <p className="font-light">{concurso.lugar}</p>
                  </div>

                  <div>
                    <p className="font-medium mb-3 text-sm">Categorías:</p>
                    <div className="flex flex-wrap gap-2">
                      {concurso.categorias.map((cat, idx) => (
                        <span 
                          key={idx}
                          className="px-4 py-2 bg-[var(--color-cream)] border border-[var(--color-silver)] rounded text-xs"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <Button 
                  variant={concurso.estado === 'proximo' ? 'primary' : 'secondary'} 
                  href="/contacto"
                >
                  {concurso.estado === 'proximo' ? 'Inscribirme' : 'Ver Resultados'}
                </Button>
              </Card>
            ))}
          </div>

          {concursosFiltrados.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-[var(--color-navy)] font-serif">
                No hay concursos en esta categoría por el momento.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Galería de fotos de concursos */}
      <section className="section-padding bg-[var(--color-cream)]" style={{ marginBottom: '6rem' }}>
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="font-serif text-[var(--color-navy)] mb-4">
              Momentos de Gloria
            </h2>
            <p className="text-lg">
              Nuestros jinetes brillando en la pista
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div 
                key={item}
                className="relative h-80 bg-[var(--color-silver)] bg-opacity-20 rounded-lg overflow-hidden transition-luxury hover:shadow-lg cursor-pointer"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-[var(--color-navy)] font-serif text-sm">
                      Foto Concurso {item}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[var(--color-navy)] text-[var(--color-cream)] section-padding">
        <div className="container-custom text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            ¿Querés competir con nosotros?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
            Preparate para tu próximo desafío ecuestre con entrenamiento profesional
          </p>
          <Button variant="outline" href="/contacto">
            Consultar Inscripciones
          </Button>
        </div>
      </section>
    </>
  );
}
