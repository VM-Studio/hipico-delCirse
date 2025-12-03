'use client';

import React, { useState } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    motivo: 'clases',
    mensaje: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí irá la lógica de envío del formulario
    console.log('Formulario enviado:', formData);
    alert('¡Gracias por tu consulta! Te contactaremos pronto.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      {/* Hero / Bloque principal */}
      <section className="section-padding bg-[var(--color-cream)]">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-serif text-[var(--color-navy)] mb-6">
              Contactanos y Vení a Conocernos en Persona
            </h1>
            <p className="text-xl leading-relaxed">
              Estamos para responder todas tus dudas sobre clases, concursos, 
              instalaciones o cualquier consulta que tengas.
            </p>
          </div>

          {/* Grid: Formulario + Datos de contacto */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Formulario - 2 columnas */}
            <div className="lg:col-span-2">
              <Card variant="light" hoverable={false}>
                <h2 className="font-serif text-2xl text-[var(--color-navy)] mb-8 underline-luxury">
                  Enviá tu Consulta
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nombre */}
                  <div>
                    <label htmlFor="nombre" className="block font-medium mb-2 text-[var(--color-navy)]">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      required
                      value={formData.nombre}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-[var(--color-silver)] rounded-md focus:outline-none focus:border-[var(--color-navy)] transition-luxury bg-white"
                      placeholder="Tu nombre"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block font-medium mb-2 text-[var(--color-navy)]">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-[var(--color-silver)] rounded-md focus:outline-none focus:border-[var(--color-navy)] transition-luxury bg-white"
                      placeholder="tu@email.com"
                    />
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label htmlFor="telefono" className="block font-medium mb-2 text-[var(--color-navy)]">
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      required
                      value={formData.telefono}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-[var(--color-silver)] rounded-md focus:outline-none focus:border-[var(--color-navy)] transition-luxury bg-white"
                      placeholder="+54 9 11 1234-5678"
                    />
                  </div>

                  {/* Motivo */}
                  <div>
                    <label htmlFor="motivo" className="block font-medium mb-2 text-[var(--color-navy)]">
                      Motivo de Consulta *
                    </label>
                    <select
                      id="motivo"
                      name="motivo"
                      required
                      value={formData.motivo}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-[var(--color-silver)] rounded-md focus:outline-none focus:border-[var(--color-navy)] transition-luxury bg-white"
                    >
                      <option value="clases">Clases</option>
                      <option value="concursos">Concursos</option>
                      <option value="visita">Agendar Visita</option>
                      <option value="pensionado">Pensionado / Alojamiento</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>

                  {/* Mensaje */}
                  <div>
                    <label htmlFor="mensaje" className="block font-medium mb-2 text-[var(--color-navy)]">
                      Mensaje *
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      required
                      value={formData.mensaje}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-[var(--color-silver)] rounded-md focus:outline-none focus:border-[var(--color-navy)] transition-luxury bg-white resize-none"
                      placeholder="Contanos qué necesitás saber..."
                    />
                  </div>

                  {/* Botón */}
                  <Button variant="primary">
                    Enviar Consulta
                  </Button>
                </form>
              </Card>
            </div>

            {/* Datos de contacto directos - 1 columna */}
            <div className="space-y-8">
              
              {/* Información de contacto */}
              <Card variant="light" hoverable={false}>
                <h3 className="font-serif text-xl text-[var(--color-navy)] mb-6 underline-luxury">
                  Contacto Directo
                </h3>

                <div className="space-y-6">
                  {/* Teléfono */}
                  <div>
                    <p className="font-semibold text-[var(--color-navy)] mb-1 text-sm">Teléfono</p>
                    <a 
                      href="tel:+5491112345678" 
                      className="text-[var(--color-navy)] hover:text-[var(--color-silver)] transition-luxury text-sm"
                    >
                      +54 9 11 1234-5678
                    </a>
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <p className="font-semibold text-[var(--color-navy)] mb-1 text-sm">WhatsApp</p>
                    <a 
                      href="https://wa.me/5491112345678" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-navy)] hover:text-[var(--color-silver)] transition-luxury text-sm"
                    >
                      Enviar mensaje
                    </a>
                  </div>

                  {/* Email */}
                  <div>
                    <p className="font-semibold text-[var(--color-navy)] mb-1 text-sm">Email</p>
                    <a 
                      href="mailto:info@hipicodelcirsee.com" 
                      className="text-[var(--color-navy)] hover:text-[var(--color-silver)] transition-luxury break-all text-sm"
                    >
                      info@hipicodelcirsee.com
                    </a>
                  </div>

                  {/* Dirección */}
                  <div>
                    <p className="font-semibold text-[var(--color-navy)] mb-1 text-sm">Dirección</p>
                    <p className="text-[var(--color-navy)] text-sm">
                      Ruta Provincial 23, Km 15<br />
                      Pilar, Buenos Aires<br />
                      Argentina
                    </p>
                  </div>
                </div>
              </Card>

              {/* Horarios */}
              <Card variant="dark" hoverable={false}>
                <h3 className="font-serif text-xl text-[var(--color-cream)] mb-6 underline-luxury">
                  Horarios
                </h3>

                <div className="space-y-4 text-[var(--color-cream)]">
                  <div className="flex justify-between items-center pb-3 border-b border-[var(--color-silver)] border-opacity-30">
                    <span className="font-medium">Lunes a Viernes</span>
                    <span className="font-light">8:00 - 20:00 hs</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-[var(--color-silver)] border-opacity-30">
                    <span className="font-medium">Sábados</span>
                    <span className="font-light">8:00 - 18:00 hs</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-[var(--color-silver)] border-opacity-30">
                    <span className="font-medium">Domingos</span>
                    <span className="font-light">9:00 - 14:00 hs</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Feriados</span>
                    <span className="font-light">Consultar</span>
                  </div>
                </div>
              </Card>

              {/* Redes sociales */}
              <Card variant="light" hoverable={false}>
                <h3 className="font-serif text-xl text-[var(--color-navy)] mb-6 underline-luxury">
                  Redes Sociales
                </h3>

                <div className="flex gap-4 justify-center">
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
              </Card>

            </div>
          </div>
        </div>
      </section>

      {/* Mapa (placeholder) */}
      <section className="h-96 bg-[var(--color-silver)] bg-opacity-20">
        <div className="h-full flex items-center justify-center">
          <div className="text-center p-8">
            <p className="text-[var(--color-navy)] font-serif text-sm">
              Aquí irá el mapa embebido de Google Maps
            </p>
            <p className="text-[var(--color-navy)] text-xs mt-2 font-light">
              Ruta Provincial 23, Km 15 - Pilar, Buenos Aires
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
