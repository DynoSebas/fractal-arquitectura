"use client";

import { useState, FormEvent } from "react";

export default function Contactanos() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    contactPreference: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: "success",
          message: "¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.",
        });
        setFormData({ name: "", email: "", phone: "", message: "", contactPreference: "" });
      } else {
        setSubmitStatus({
          type: "error",
          message: data.error || "Hubo un error al enviar el mensaje. Por favor, intenta de nuevo.",
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Hubo un error al enviar el mensaje. Por favor, intenta de nuevo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-0 bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center bg-gradient-to-br from-[var(--color-secondary)] via-[var(--color-primary)]/70 to-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight leading-tight"
            style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
          >
            CONTÁCTANOS
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Estamos aquí para ayudarte con tus proyectos
          </p>
        </div>
      </section>

      {/* Formulario de Contacto Integrado */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Columna izquierda - Formulario */}
            <div>
              <h2 
                className="text-4xl md:text-5xl font-bold text-[var(--color-secondary)] mb-8 leading-tight"
                style={{ fontFamily: 'var(--font-montserrat), sans-serif', fontWeight: 800 }}
              >
                Creemos en desarrollos viables, <span className="text-[var(--color-primary)]">sólidos y con identidad</span>
              </h2>
              
              <p className="text-lg text-[var(--color-secondary)]/80 mb-12 leading-relaxed">
                Cada proyecto que desarrollamos responde a una mirada crítica, propositiva y decidida.
              </p>

              {submitStatus.type && (
                <div
                  className={`mb-8 p-6 ${
                    submitStatus.type === "success"
                      ? "bg-green-50 text-green-800 border-l-4 border-green-500"
                      : "bg-red-50 text-red-800 border-l-4 border-red-500"
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[var(--color-secondary)] mb-3 uppercase tracking-wide"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
                  >
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-4 border border-gray-300 bg-white text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/30 transition-colors"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[var(--color-secondary)] mb-3 uppercase tracking-wide"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
                  >
                    Correo
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-4 border border-gray-300 bg-white text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/30 transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-[var(--color-secondary)] mb-3 uppercase tracking-wide"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
                  >
                    Teléfono (10 dígitos)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-4 border border-gray-300 bg-white text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/30 transition-colors"
                    placeholder="33 1234 5678"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactPreference"
                    className="block text-sm font-medium text-[var(--color-secondary)] mb-3 uppercase tracking-wide"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
                  >
                    ¿Cómo prefieres que te contacten?
                  </label>
                  <select
                    id="contactPreference"
                    name="contactPreference"
                    value={formData.contactPreference}
                    onChange={handleChange}
                    className="w-full px-4 py-4 border border-gray-300 bg-white text-[var(--color-secondary)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/30 transition-colors"
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="email">Correo electrónico</option>
                    <option value="phone">Teléfono</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[var(--color-secondary)] mb-3 uppercase tracking-wide"
                    style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-4 border border-gray-300 bg-white text-[var(--color-secondary)] resize-none focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/30 transition-colors"
                    placeholder="Cuéntanos sobre tu proyecto..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-[var(--color-primary)] text-white font-semibold tracking-wide uppercase hover:bg-[var(--color-primary)]/85 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-[var(--color-primary)]/20"
                  style={{ fontFamily: 'var(--font-montserrat), sans-serif', letterSpacing: '0.1em' }}
                >
                  {isSubmitting ? "Enviando..." : "Enviar"}
                </button>
              </form>
            </div>

            {/* Columna derecha - Imagen y Contacto */}
            <div className="space-y-12">
              <div className="relative h-[500px] bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-secondary)]/10 via-[var(--color-primary)]/15 to-[var(--color-accent)]/10"></div>
              </div>
              
              <div className="border-t border-[var(--color-primary)]/20 pt-8">
                <div className="text-sm uppercase tracking-wider text-[var(--color-secondary)]/60 mb-8" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                  Información
                </div>
                
                <div className="space-y-8">
                  <div>
                    <div className="font-semibold text-xl text-[var(--color-secondary)] mb-2" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                      Claris Racc
                    </div>
                    <div className="text-sm text-[var(--color-secondary)]/70 uppercase tracking-wide">
                      Directora de desarrollo de proyectos
                    </div>
                  </div>
                  
                  <div>
                    <a href="mailto:claris.racc@gmail.com" className="text-lg text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors">
                      claris.racc@gmail.com
                    </a>
                  </div>
                  
                  <div>
                    <a href="tel:3312543139" className="text-lg text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors">
                      33 1254 3139
                    </a>
                  </div>
                  
                  <div className="pt-8 border-t border-[var(--color-primary)]/20">
                    <div className="text-sm text-[var(--color-secondary)]/60 uppercase tracking-wide mb-2" style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}>
                      Ubicación
                    </div>
                    <p className="text-[var(--color-secondary)]/80">
                      Calle Siena 1092, Col. Providencia,<br />
                      Guadalajara, Jalisco
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
