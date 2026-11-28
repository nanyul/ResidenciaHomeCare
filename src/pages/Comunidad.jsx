import { motion, AnimatePresence } from 'framer-motion';
import { Star, Plus } from 'lucide-react';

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

export default function ComunidadPage() {
  return (
    <div className="w-full">
      <div className="residence-banner border-b px-4 py-16 text-center">
        <Reveal><h1 className="text-4xl md:text-5xl font-extrabold" style={{ color: colors.textoOscuro }}>Vida en la residencia</h1></Reveal>
        <Reveal delay={200}><p className="mt-4 text-lg max-w-2xl mx-auto" style={{ color: colors.textoGris }}>Conozca las actividades y encuentre respuestas a las preguntas más comunes de las familias.</p></Reveal>
      </div>

      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MURO DE ACTIVIDADES */}
        <Reveal className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-wider uppercase mb-2" style={{ color: colors.rosa }}>Vida en el Hogar</h2>
          <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ color: colors.textoOscuro }}>Muro de Actividades Recientes</h2>
        </Reveal>

        <Reveal className="mb-24 rounded-3xl border p-8 text-center" style={{ borderColor: colors.grisClaro, backgroundColor: `${colors.grisClaro}55` }}>
          <h3 className="mb-3 text-2xl font-bold" style={{ color: colors.textoOscuro }}>Próximamente</h3>
          <p className="mx-auto max-w-2xl leading-relaxed" style={{ color: colors.textoGris }}>
            Compartiremos fotografías y actividades recientes de cumpleaños, talleres, celebraciones y encuentros comunitarios en la residencia.
          </p>
        </Reveal>

        <Reveal className="text-center mb-12">
          <h2 className="text-sm font-bold tracking-wider uppercase mb-2" style={{ color: colors.verdeTeal }}>Resolvemos tus dudas</h2>
          <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ color: colors.textoOscuro }}>Preguntas Frecuentes</h2>
        </Reveal>
        <div className="space-y-4 max-w-4xl mx-auto">
          {[
            { q: "¿Cuál es el proceso formal de admisión?", a: "Para el ingreso a la residencia es necesario una valoración con el médico geriatra de la institución." },
            { q: "¿Cuáles son los horarios de visita?", a: "De lunes a domingo, de 9:00 a.m. a 11:30 a.m. y de 1:00 p.m. a 4:00 p.m., con cita previa." },
            { q: "¿Qué actividades realizan las personas adultas mayores durante el día?", a: "Se realizan actividades recreativas, ocupacionales, físicas y sociales de acuerdo con las capacidades, preferencias y condiciones de cada persona adulta mayor." },
            { q: "¿Mi familiar podrá participar en actividades religiosas o espirituales?", a: "Se respetan las creencias, valores y preferencias espirituales de cada persona, facilitando su participación cuando así lo desee y sea posible." },
            { q: "¿Podemos sacar a nuestro familiar de la residencia para compartir en familia?", a: "Sí, siempre que se coordine previamente con la residencia y se consideren las condiciones de salud." }
          ].map((faq, i) => (
            <Reveal key={i} delay={i * 100}>
              <details className="rounded-2xl p-5 group cursor-pointer transition border border-transparent hover:border-gray-300" style={{ backgroundColor: colors.grisClaro }}>
                <summary className="flex justify-between items-center font-bold text-lg select-none list-none" style={{ color: colors.textoOscuro }}>
                  {faq.q}
                  <Plus size={20} style={{ color: colors.rosa }} className="transition-transform group-open:rotate-45" />
                </summary>
                <div className="mt-4 leading-relaxed pt-2" style={{ color: colors.textoGris }}>{faq.a}</div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
