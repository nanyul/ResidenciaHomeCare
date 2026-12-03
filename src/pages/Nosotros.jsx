import { motion, useReducedMotion } from 'framer-motion';
import { Activity, Apple, CheckCircle, Eye, Heart, Stethoscope, Target } from 'lucide-react';

const colors = {
  blanco: '#FFFFFF',
  grisClaro: '#E4E5E6',
  rosa: '#F69BAC',
  verdeTeal: '#66B3B4',
  textoOscuro: '#2D3748',
  textoGris: '#4A5568'
};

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

export default function NosotrosPage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full">
      <div className="residence-banner border-b px-4 py-16 text-center">
        <Reveal><h1 className="text-4xl md:text-5xl font-extrabold" style={{ color: colors.textoOscuro }}>Nuestra Identidad</h1></Reveal>
        <Reveal delay={200}><p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: colors.textoGris }}>Conozca nuestra misión, filosofía y al cálido equipo humano que hace de este lugar un verdadero hogar.</p></Reveal>
      </div>

      <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <Reveal><img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Personal empático" className="rounded-3xl shadow-lg" /></Reveal>
          <Reveal delay={200}>
            <h2 className="text-3xl font-bold mb-8" style={{ color: colors.textoOscuro }}>Filosofía de Cuidado</h2>
            <div className="mb-8 p-6 border rounded-2xl shadow-sm bg-white" style={{ borderColor: colors.grisClaro }}>
              <h3 className="text-xl font-bold mb-3 flex items-center" style={{ color: colors.rosa }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 bg-opacity-20" style={{ backgroundColor: colors.rosa }}><Target size={18} /></div> Misión
              </h3>
              <p className="leading-relaxed" style={{ color: colors.textoGris }}>Ser una residencia que acoge y acompaña a personas adultas mayores, brinda una cálida atención respetuosa y profesional para favorecer una vida significativa y en plenitud. Reconocemos la individualidad, historia, derechos y necesidades de cada residente, promoviendo participación, bienestar, convivencia y felicidad en un entorno de cariño, confianza y respeto.</p>
            </div>
            <div className="p-6 border rounded-2xl shadow-sm bg-white" style={{ borderColor: colors.grisClaro }}>
              <h3 className="text-xl font-bold mb-3 flex items-center" style={{ color: colors.verdeTeal }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 bg-opacity-20" style={{ backgroundColor: colors.verdeTeal }}><Eye size={18} /></div> Visión
              </h3>
              <p className="leading-relaxed" style={{ color: colors.textoGris }}>Ser una institución líder y de reconocido prestigio en la atención de personas adultas mayores, distinguiéndonos por la excelencia de nuestros servicios, la preparación de nuestro equipo humano y una cultura basada en la empatía, el respeto y la vocación de servicio.</p>
            </div>
          </Reveal>
        </div>
      </div>

      <section aria-labelledby="equipo-titulo" className="border-t border-teal-100 bg-[#f2f8f5] py-14 sm:pb-20 sm:pt-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 grid items-end gap-4 md:mb-10 md:grid-cols-[1.2fr_1fr] md:gap-10">
            <h2 id="equipo-titulo" className="text-4xl font-extrabold leading-tight text-slate-800 lg:text-5xl">Nuestro equipo interdisciplinario</h2>
            <p className="max-w-md leading-relaxed text-slate-700 md:justify-self-end">Conozca cómo contribuye cada área al cuidado diario de las personas residentes.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              ['Médico geriatra', Stethoscope, ['Valoración médica integral', 'Diagnóstico y tratamiento', 'Supervisión de tratamientos farmacológicos', 'Prevención y promoción de la salud', 'Comunicación humanizada con las familias']],
              ['Enfermería', Heart, ['Cuidado integral de la persona adulta mayor', 'Prevención y control de enfermedades', 'Administración y control de medicamentos', 'Atención de emergencias', 'Comunicación humanizada con las familias']],
              ['Terapia física', Activity, ['Valoración física y funcional', 'Programas de terapia física', 'Prevención de caídas y movilidad', 'Rehabilitación funcional', 'Atención a residentes con dependencia']],
              ['Nutrición', Apple, ['Valoración nutricional', 'Planes de alimentación individualizados', 'Planificación y elaboración de menús', 'Atención a necesidades alimentarias especiales', 'Prevención y seguimiento nutricional']]
            ].map(([title, Icon, items], index) => (
              <motion.article
                key={title}
                className="residence-card overflow-hidden rounded-2xl transition-shadow hover:shadow-lg motion-reduce:transition-none"
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.09, ease: 'easeOut' }}
                whileHover={reduceMotion ? undefined : { y: -5, transition: { duration: 0.2 } }}
              >
                <div className="flex items-center gap-4 border-b border-teal-100 bg-teal-50/75 px-5 py-4 sm:px-7">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-800 text-white">
                    <Icon size={23} aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-800">{title}</h3>
                </div>
                <ul role="list" className="space-y-2.5 px-5 py-5 leading-relaxed text-slate-700 sm:px-7">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle size={18} className="mt-1 shrink-0 text-rose-600" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
