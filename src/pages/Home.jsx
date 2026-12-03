import residenceIllustration from '../../images/home2.jpeg';
import { useEffect, useRef, useState } from 'react';
import { animate, motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import {
  Heart, Home as HomeIcon, Menu, X, ArrowRight, Stethoscope, Activity, Users, Star,
  Plus, Send, MessageSquare, Info, CheckCircle, MapPin, Phone, Mail,
  Target, Eye, Apple, Puzzle, Search, Users as UsersIcon
} from 'lucide-react';

const colors = {
  blanco: '#FFFFFF',
  grisClaro: '#E4E5E6',
  rosa: '#F69BAC',
  verdeTeal: '#66B3B4',
  textoOscuro: '#2D3748',
  textoGris: '#4A5568'
};

const testimonials = [
  {
    text: '"Estuvimos, estamos y seguimos muy agradecidos con el trato que recibió Clara Margareth Allison. Desde la primera semana vimos y sentimos el cambio en ella, al estar acompañada, cuidada y recibiendo las atenciones necesarias."',
    author: "Francisco Hernández", role: "Familiar de residente", initials: "FH", color: colors.rosa
  },
  {
    text: '"Nuestra querida amiga Clara Allison era residente por más de dos años. Como amigos y cuidadores profesionales estuvimos y estamos muy satisfechos con el cuidado que recibió. El hogar es sumamente limpio, ordenado y, más que todo, un hogar."',
    author: "Lic. Jon Graham Mitchell", role: "Familiar de residente", initials: "JM", color: colors.verdeTeal
  },
  {
    text: '"Estoy muy contenta de haber llevado a mi hermana a este hogar porque me siento tranquila por los cuidados que le brindan. Su salud ha mejorado y la atención del servicio es excelente."',
    author: "Nora Kopper", role: "Hermana de residente", initials: "NK", color: colors.textoGris
  },
  {
    text: '"Desde el momento en que mi abuelita ingresó al hogar nos hemos sentido muy en paz y agradecidos. Le han dado ese cuidado de calidad que mi abuelita se merece."',
    author: "Raquel Díaz Jiménez", role: "Nieta de residente", initials: "RD", color: colors.rosa
  },
  {
    text: '"Mi madre Daisy Salas recibió una atención muy profesional por parte del personal de cuidado. Siempre recibió respeto y cariño. Siempre estaré agradecido con todo el personal."',
    author: "Hernan Esquivel", role: "Hijo de residente", initials: "HE", color: colors.verdeTeal
  },
  {
    text: '"En la Residencia Geriátrica Santa Clara encontramos para nuestro padre un lugar seguro, con personas muy responsables, cariñosas y comprometidas con su bienestar. Como familia nos sentimos muy agradecidos por todas sus atenciones, calidez humana y apoyo. Un agradecimiento especial para la señora Lorna administradora del Hogar por todo el apoyo brindado durante la estancia de mi padre en ese lugar."',
    author: "Silvia Castaing", role: "Hija de residente", initials: "SC", color: colors.textoGris
  }
];
function HoursCounter({ color }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [hours, setHours] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const animation = animate(0, 24, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (value) => setHours(Math.round(value)),
    });

    return () => animation.stop();
  }, [inView, reduceMotion]);

  return (
    <div ref={ref} className="mb-2 text-3xl font-extrabold md:text-4xl" style={{ color }}>
      <span className="sr-only">24 horas</span>
      <span className="tabular-nums" aria-hidden="true">{reduceMotion ? 24 : hours} h</span>
    </div>
  );
}

const Reveal = ({ children, delay = 0, className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: delay / 1000, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function Home({ setPage }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPointerOverCarousel, setIsPointerOverCarousel] = useState(false);
  const [isCarouselFocused, setIsCarouselFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isCarouselPaused = isPointerOverCarousel || isCarouselFocused;
  const visibleTestimonials = [
    testimonials[activeTestimonial],
    testimonials[(activeTestimonial + 1) % testimonials.length]
  ];

  useEffect(() => {
    if (prefersReducedMotion || isCarouselPaused) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [isCarouselPaused, prefersReducedMotion]);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="residence-hero relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 flex flex-col lg:flex-row items-center">
          <Reveal className="w-full lg:w-1/2 pr-0 lg:pr-12 text-center lg:text-left z-10">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-teal-800">Residencia Geriátrica en La Garita, Alajuela</p>
            <h1 className="residence-title mb-4">
              Calidez que acoge, <em>respeto que dignifica.</em>
            </h1>
            <p className="mt-4 text-lg sm:text-xl mb-8 leading-relaxed" style={{ color: colors.textoGris }}>
              Un hogar donde la calidez, el respeto y la dignidad son parte de cada cuidado.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button onClick={() => setPage('contacto')} className="px-8 py-3 font-bold rounded-full text-white transition shadow-lg hover:-translate-y-1" style={{ backgroundColor: "#245d53" }}>
                Agendar una visita
              </button>
              <button onClick={() => setPage('servicios')} className="residence-outline rounded-full px-8 py-3 font-bold transition">
                Conocer servicios
              </button>
            </div>
          </Reveal>
          <Reveal delay={200} className="w-full lg:w-1/2 mt-12 lg:mt-0 relative">
            <img src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Enfermera sonriendo con adulto mayor" className="w-full h-[400px] object-cover shadow-2xl rounded-bl-[100px] rounded-tr-[50px] relative z-10" />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-full opacity-20 -z-0" style={{ backgroundColor: colors.rosa }}></div>
          </Reveal>
        </div>
      </div>

      {/* Previsualización Nosotros */}
      <div className="py-20 overflow-hidden" style={{ backgroundColor: colors.blanco }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
          <Reveal className="w-full lg:w-1/2 relative">
            <img src={residenceIllustration} alt="Ilustración de acompañamiento a personas adultas mayores" className="rounded-3xl shadow-xl relative z-10" />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-full opacity-20 -z-0" style={{ backgroundColor: colors.rosa }}></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full opacity-20 -z-0" style={{ backgroundColor: colors.verdeTeal }}></div>
          </Reveal>
          <Reveal delay={200} className="w-full lg:w-1/2">
            <h2 className="text-sm font-bold tracking-wider uppercase mb-2" style={{ color: colors.rosa }}>Nuestra Misión</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold mb-6" style={{ color: colors.textoOscuro }}>Atención centrada en el corazón</h3>
            <p className="text-lg mb-6 leading-relaxed" style={{ color: colors.textoGris }}>
              Creemos que la vida merece ser vivida en plenitud, con cariño y respeto. Por eso, brindamos experiencias que fortalecen un trato digno, vínculos afectivos, participación y felicidad.
            </p>
            <button onClick={() => setPage('nosotros')} className="font-bold text-lg transition flex items-center" style={{ color: colors.verdeTeal }} onMouseOver={(e) => e.currentTarget.style.color = colors.rosa} onMouseOut={(e) => e.currentTarget.style.color = colors.verdeTeal}>
              Conocer a nuestro equipo <ArrowRight className="ml-2" size={20} />
            </button>
          </Reveal>
        </div>
      </div>

      {/* Previsualización Servicios */}
      <div className="py-20 relative" style={{ backgroundColor: colors.grisClaro }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-wider uppercase mb-2" style={{ color: colors.rosa }}>NUESTROS SERVICIOS</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold" style={{ color: colors.textoOscuro }}>Cuidado completo y compasivo</h3>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: HomeIcon, title: "Estancia y Cuidado", desc: "Habitaciones cómodas, limpias y adaptadas para garantizar seguridad y un descanso reparador.", color: colors.rosa },
              { icon: Activity, title: "Enfermería 24/7", desc: "Personal de enfermería y equipo médico para garantizar el bienestar físico, emocional y mental.", color: colors.verdeTeal },
              { icon: Users, title: "Recreación y Terapia", desc: "Actividades recreativas, terapia ocupacional y estimulación cognitiva para mantener su bienestar y felicidad.", color: colors.rosa }
            ].map((srv, idx) => (
              <Reveal key={idx} delay={idx * 200} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-opacity-10" style={{ backgroundColor: srv.color }}>
                  <srv.icon size={32} />
                </div>
                <h4 className="text-xl font-bold mb-3" style={{ color: colors.textoOscuro }}>{srv.title}</h4>
                <p style={{ color: colors.textoGris }}>{srv.desc}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center">
            <button onClick={() => setPage('servicios')} className="inline-flex items-center justify-center px-8 py-3 font-bold rounded-full text-white transition shadow-md hover:opacity-90" style={{ backgroundColor: colors.verdeTeal }}>
              Ver todos los servicios <Plus className="ml-2" size={20} />
            </button>
          </Reveal>
        </div>
      </div>

      {/* Carrusel de testimonios */}
      <div className="py-20 relative overflow-hidden" style={{ backgroundColor: colors.blanco }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <h2 className="text-sm font-bold tracking-wider uppercase mb-2" style={{ color: colors.rosa }}>TESTIMONIOS</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold" style={{ color: colors.textoOscuro }}>Lo que dicen nuestras familias</h3>
          </Reveal>

          <Reveal>
            <div
              className="mx-auto max-w-5xl"
              onMouseEnter={() => setIsPointerOverCarousel(true)}
              onMouseLeave={() => setIsPointerOverCarousel(false)}
              onFocus={() => setIsCarouselFocused(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsCarouselFocused(false);
                }
              }}
            >
              <div aria-live={isCarouselPaused ? "polite" : "off"} aria-atomic="true">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeTestimonial}
                    initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -24 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
                    role="group"
                    aria-roledescription="diapositiva"
                    className="grid gap-6 md:grid-cols-2"
                  >
                    {visibleTestimonials.map((testimonial, index) => (
                      <article
                        key={testimonial.author}
                        role="group"
                        aria-roledescription="testimonio"
                        aria-label={`${testimonial.author}, ${activeTestimonial + index + 1 > testimonials.length ? 1 : activeTestimonial + index + 1} de ${testimonials.length}`}
                        className={`${index === 1 ? "hidden md:block" : ""} min-h-72 h-full rounded-3xl border p-8 shadow-sm sm:p-10`}
                        style={{ backgroundColor: `${testimonial.color}10`, borderColor: `${testimonial.color}30` }}
                      >
                        <div className="mb-5 flex" role="img" aria-label="5 estrellas">
                          {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={16} fill="currentColor" style={{ color: testimonial.color }} aria-hidden="true" />)}
                        </div>
                        <p className="mb-8 text-lg font-medium italic leading-relaxed" style={{ color: colors.textoOscuro }}>{testimonial.text}</p>
                        <div className="flex items-center">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full text-xl font-bold text-white shadow-sm" style={{ backgroundColor: testimonial.color }}>
                            {testimonial.initials}
                          </div>
                          <div className="ml-4">
                            <p className="font-bold" style={{ color: colors.textoOscuro }}>{testimonial.author}</p>
                            <p className="text-sm" style={{ color: colors.textoGris }}>{testimonial.role}</p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex justify-center gap-2" role="group" aria-label="Seleccionar testimonio">
                {testimonials.map((testimonial, index) => (
                  <button
                    key={testimonial.author}
                    type="button"
                    onClick={() => setActiveTestimonial(index)}
                    className={`h-2.5 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${activeTestimonial === index ? "w-7 bg-teal-700" : "w-2.5 bg-slate-300 hover:bg-slate-400"}`}
                    aria-label={`Ver testimonio ${index + 1}`}
                    aria-current={activeTestimonial === index ? "true" : undefined}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Aspectos esenciales del cuidado */}
      <div className="py-20 bg-grisClaro">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-6" style={{ color: colors.textoOscuro }}>
                Cuidado permanente y respetuoso
              </h2>
              <p className="text-lg text-textoGris max-w-xl lg:max-none">
                Atención profesional centrada en las necesidades, preferencias y dignidad de cada residente.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 lg:mt-0">
              <div className="text-center p-6 rounded-3xl bg-verdeTeal/5 hover:bg-verdeTeal/10 transition-all duration-300">
                <HoursCounter color={colors.verdeTeal} />
                <div className="text-textoGris text-sm">Enfermería</div>
              </div>
              <div className="text-center p-6 rounded-3xl bg-rosa/5 hover:bg-rosa/10 transition-all duration-300">
                <HoursCounter color={colors.rosa} />
                <div className="text-textoGris text-sm">Supervisión</div>
              </div>
              <div className="text-center p-6 rounded-3xl bg-verdeTeal/5 hover:bg-verdeTeal/10 transition-all duration-300">
                <div className="text-2xl md:text-3xl font-extrabold mb-2" style={{ color: colors.verdeTeal }}>Integral</div>
                <div className="text-textoGris text-sm">Atención médica y funcional</div>
              </div>
              <div className="text-center p-6 rounded-3xl bg-rosa/5 hover:bg-rosa/10 transition-all duration-300">
                <div className="text-2xl md:text-3xl font-extrabold mb-2" style={{ color: colors.rosa }}>Familiar</div>
                <div className="text-textoGris text-sm">Ambiente cálido y seguro</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sección Por Qué Elegirnos */}
      <div className="py-20 bg-blanco">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-wider uppercase mb-2" style={{ color: colors.rosa }}>
              Por qué elegirnos
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold mb-8" style={{ color: colors.textoOscuro }}>
              Tu tranquilidad, nuestro compromiso
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl border border-rosa/50 bg-rosa/10 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group">
              <div className="w-14 h-14 rounded-2xl bg-rosa/30 flex items-center justify-center mx-auto mb-6 group-hover:bg-rosa/40 transition-colors duration-300" style={{ color: colors.rosa }}>
                <Users size={24} />
              </div>
              <h4 className="text-xl font-bold mb-4 text-center" style={{ color: colors.textoOscuro }}>
                Calidad humana
              </h4>
              <p className="text-textoGris text-sm leading-relaxed text-center">
                Trato respetuoso, digno y cálido para cada residente, como si fueran parte de nuestra propia familia.
              </p>
            </div>
            <div className="p-8 rounded-3xl border border-verdeTeal/50 bg-verdeTeal/10 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group">
              <div className="w-14 h-14 rounded-2xl bg-verdeTeal/30 flex items-center justify-center mx-auto mb-6 group-hover:bg-verdeTeal/40 transition-colors duration-300" style={{ color: colors.verdeTeal }}>
                <Stethoscope size={24} />
              </div>
              <h4 className="text-xl font-bold mb-4 text-center" style={{ color: colors.textoOscuro }}>
                Personal certificado
              </h4>
              <p className="text-textoGris text-sm leading-relaxed text-center">
                Equipo interdisciplinario con experiencia en geriatría, enfermería y fisioterapia.
              </p>
            </div>
            <div className="p-8 rounded-3xl border border-rosa/50 bg-rosa/10 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group">
              <div className="w-14 h-14 rounded-2xl bg-rosa/30 flex items-center justify-center mx-auto mb-6 group-hover:bg-rosa/40 transition-colors duration-300" style={{ color: colors.rosa }}>
                <HomeIcon size={24} />
              </div>
              <h4 className="text-xl font-bold mb-4 text-center" style={{ color: colors.textoOscuro }}>
                Instalaciones modernas
              </h4>
              <p className="text-textoGris text-sm leading-relaxed text-center">
                Espacios adaptados, seguros y rodeados de naturaleza en La Garita de Alajuela.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sección CTA Final */}
      <div className="py-24 bg-grisClaro">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] p-10 lg:p-16 shadow-2xl border border-grisClaro text-center">
            <div className="w-16 h-16 rounded-full bg-rosa/10 flex items-center justify-center mx-auto mb-8" style={{ color: colors.rosa }}>
              <Heart size={32} />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6" style={{ color: colors.textoOscuro }}>
              Estamos aquí para acompañarte
            </h2>
            <p className="text-lg text-textoGris mb-10 max-w-2xl mx-auto leading-relaxed">
              Tu tranquilidad y la de tu familia es nuestra prioridad.
            </p>
            <button
              onClick={() => setPage('contacto')}
              className="px-10 py-4 font-bold rounded-full text-white transition shadow-lg hover:-translate-y-1 w-full sm:w-auto"
              style={{ backgroundColor: colors.rosa }}
            >
              Agenda una visita
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
