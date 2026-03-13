import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import PhotoCarousel from '../components/PhotoCarousel'
import PlansSection from '../components/PlansSection'
import HorizontalScroll from '../components/HorizontalScroll'
import InstagramPanel from '../components/InstagramPanel'
import { useGymData } from '../hooks/useGymData'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

// ─── About panel (used as one of the horizontal panels) ───
function AboutPanel({ content, loading }) {
  return (
    <section className="relative h-full min-h-screen w-full flex items-center overflow-hidden px-5 sm:px-8 md:px-16">
      {/* ── Background video ── */}
      <video
        autoPlay muted loop playsInline preload="none"
        className="absolute inset-0 w-full h-full object-cover object-center"
        aria-hidden="true"
      >
        <source src="/images/video2.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/78" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16 lg:gap-24">

        {/* ── Left: text ── */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <div className="space-y-4">
              <div className="h-4 w-24 bg-white/5 rounded animate-pulse" />
              <div className="h-16 w-3/4 bg-white/5 rounded animate-pulse" />
              <div className="h-4 w-full bg-white/5 rounded animate-pulse mt-6" />
              <div className="h-4 w-5/6 bg-white/5 rounded animate-pulse" />
              <div className="h-4 w-4/6 bg-white/5 rounded animate-pulse" />
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-3 text-[#39d353] text-xs font-bold uppercase tracking-[0.3em]">
                <span className="w-6 h-px bg-[#39d353]" />
                Nosotros
              </span>
              <h2 className="mt-4 text-[clamp(2.5rem,5vw,4.5rem)] font-black uppercase leading-[0.9] text-white">
                {content.about_title || 'Nuestra Filosofía'}
              </h2>
              <p className="mt-8 text-white/50 text-[clamp(0.95rem,1.4vw,1.15rem)] leading-relaxed max-w-lg">
                {content.about_text || ''}
              </p>
              <motion.div
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.4 }}
                className="mt-10 h-px bg-gradient-to-r from-[#39d353] via-[#39d353]/30 to-transparent max-w-xs"
              />
            </motion.div>
          )}
        </div>

        {/* ── Right: Instagram panel ── */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex-shrink-0 w-full max-w-[27rem] flex justify-center md:justify-end mt-16 md:mt-24"
        >
          <InstagramPanel />
        </motion.div>

      </div>
    </section>
  )
}

// ─── Schedule section ────────────────────────────────────
const SCHEDULES = [
  {
    label: 'Horario Regular',
    days:  'Lunes a Viernes',
    hours: ['8:00 am – 1:00 pm', '3:00 pm – 10:00 pm'],
    special: false,
  },
  {
    label: 'Fin de Semana',
    days:  'Sábados y Domingos',
    hours: ['9:00 am – 2:00 pm'],
    special: false,
  },
]

const PROFESSIONALS = [
  {
    id: 1,
    name: 'Camila Torres',
    role: 'Entrenadora de Fuerza',
    description:
      'Diseña planes progresivos para hipertrofia y rendimiento, con seguimiento semanal de cargas y tecnica.',
    image:
      'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=1200&q=80',
  },
  {
    id: 2,
    name: 'Matias Rojas',
    role: 'Coach de Funcional',
    description:
      'Especialista en movilidad y acondicionamiento metabolico para mejorar resistencia, coordinacion y postura.',
    image:
      'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=1200&q=80',
  },
  {
    id: 3,
    name: 'Valentina Diaz',
    role: 'Kinesiologa Deportiva',
    description:
      'Evalua patrones de movimiento, previene lesiones y acompana la recuperacion para entrenar de forma segura.',
    image:
      'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?w=1200&q=80',
  },
]

function ProfessionalsSection() {
  return (
    <section id="profesionales" className="relative h-full min-h-screen w-full px-6 py-12 md:px-12 md:py-16 flex items-center overflow-hidden">
      <video
        autoPlay muted loop playsInline preload="none"
        className="absolute inset-0 w-full h-full object-cover object-center"
        aria-hidden="true"
      >
        <source src="/images/video1.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/83" />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-10 md:mb-12 max-w-3xl"
        >
          <span className="inline-flex items-center gap-3 text-[#39d353] text-xs font-bold uppercase tracking-[0.3em]">
            <span className="w-6 h-px bg-[#39d353]" />
            Profesionales
          </span>
          <h2 className="mt-3 text-[clamp(2rem,5vw,4.5rem)] font-black uppercase leading-[0.9] text-white">
            Equipo{' '}
            <span className="text-transparent" style={{ WebkitTextStroke: '2px #ffffff' }}>
              Experto
            </span>
          </h2>
          <p className="mt-4 text-white/50 text-sm md:text-base leading-relaxed">
            Entrenadores con enfoque tecnico, progresion medible y acompanamiento cercano para resultados reales.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch md:auto-rows-fr">
          {PROFESSIONALS.map((person, i) => (
            <motion.article
              key={person.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group relative rounded-[2rem] overflow-hidden p-[2px] hover:shadow-[0_0_35px_rgba(57,211,83,0.3)] transition-all duration-700"
            >
              {/* Animated Conic Border Edge */}
              <div
                aria-hidden="true"
                className="absolute w-[300%] aspect-square top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background: 'conic-gradient(from 0deg, transparent 35%, #39d35322 42%, #39d353 48%, #c8ffd2 50%, #39d353 52%, #39d35322 58%, transparent 65%)',
                  animation: `neon-border-rotate 3s linear infinite, ${['neon-seq-0', 'neon-seq-1', 'neon-seq-2'][i] ?? 'neon-seq-0'} 6s linear infinite`,
                }}
              />

              {/* Subdued background gradient that brightens on hover */}
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-b from-[#39d353]/10 via-black/0 to-[#39d353]/10 opacity-30 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Main Card Content */}
              <div className="relative h-full min-h-[440px] rounded-[30px] border border-white/5 border-b-[#39d353]/20 group-hover:border-[#39d353]/40 bg-[#060606]/90 backdrop-blur-2xl overflow-hidden flex flex-col transition-all duration-700 z-10">
                {/* Image Section */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={person.image}
                    alt={person.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-[800ms] ease-out group-hover:scale-110"
                  />
                  
                  {/* Neon Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-black/40 to-[#39d353]/30 mix-blend-overlay group-hover:mix-blend-normal transition-all duration-700 opacity-80 group-hover:opacity-30" />
                  
                  {/* Heavy Bottom Shadow for seamless blending */}
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#060606] to-transparent pointer-events-none" />

                  {/* Top glow decoration */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#39d353]/40 blur-[50px] rounded-full" />
                </div>

                {/* Info Section */}
                <div className="px-6 pb-7 pt-2 flex-1 flex flex-col relative z-20">
                  <p className="text-[#39d353] text-[10px] font-black uppercase tracking-[0.25em] drop-shadow-[0_0_8px_rgba(57,211,83,0.4)]">
                    {person.role}
                  </p>
                  
                  <h3 className="mt-2 text-[1.85rem] leading-[1.1] font-black tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#39d353] transition-all duration-500">
                    {person.name}
                  </h3>
                  
                  <p className="mt-4 text-white/60 group-hover:text-white/80 leading-relaxed text-sm flex-1 font-medium transition-colors duration-500">
                    {person.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ScheduleSection() {
  return (
    <section id="horarios" className="relative h-full min-h-screen w-full px-6 py-12 md:px-12 md:py-16 flex items-center overflow-hidden">
      <video
        autoPlay muted loop playsInline preload="none"
        className="absolute inset-0 w-full h-full object-cover object-center"
        aria-hidden="true"
      >
        <source src="/images/video3.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/84" />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-12 max-w-3xl"
        >
          <span className="inline-flex items-center gap-3 text-[#39d353] text-xs font-bold uppercase tracking-[0.3em]">
            <span className="w-6 h-px bg-[#39d353]" />
            Horarios
          </span>
          <h2 className="mt-3 text-[clamp(2rem,5vw,4.5rem)] font-black uppercase leading-[0.9] text-white">
            Siempre{' '}
            <span className="text-transparent" style={{ WebkitTextStroke: '2px #ffffff' }}>
              Disponible
            </span>
          </h2>
          <p className="mt-4 text-white/50 text-sm md:text-base leading-relaxed">
            Horarios estructurados para que organices tu entrenamiento sin friccion, todos los dias.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch md:auto-rows-fr max-w-4xl mx-auto">
          {SCHEDULES.map(({ label, days, hours, special }, i) => {
            const seqAnims = ['neon-seq-0', 'neon-seq-1', 'neon-seq-2']
            const seqAnim  = seqAnims[i] ?? seqAnims[0]
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 60, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-3xl overflow-hidden p-[2px] h-full"
              >
                <div
                  aria-hidden="true"
                  className="absolute w-[300%] aspect-square top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent 42%, #39d35300 44%, #39d353 48%, #c8ffd2 50%, #39d353 52%, #39d35300 56%, transparent 58%)',
                    animation: `neon-border-rotate 2.5s linear infinite, ${seqAnim} 7.5s linear infinite`,
                  }}
                />

                <div className="relative flex flex-col rounded-[22px] p-6 sm:p-7 z-10 overflow-hidden h-full min-h-[430px] bg-[#080808] text-white">
                  <div className="mb-7">
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] mb-3 text-white/35">
                      {label}
                    </p>
                    <p className="text-white/55 text-sm font-medium">{days}</p>
                  </div>

                  <div className="h-px mb-6 bg-white/[0.06]" />

                  <div className="mt-7 flex flex-col gap-2.5">
                    {hours.map((h) => (
                      <p key={h} className="text-white font-medium text-[clamp(1.05rem,1.5vw,1.25rem)] tracking-wide">
                        {h}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ─── Main page ────────────────────────────────────────────
export default function HomePage() {
  const { content, slides, plans, loading } = useGymData()

  return (
    <main className="bg-black text-white">
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────── */}
      <HeroSection content={content} dataLoaded={!loading} />

      {/* ── HORIZONTAL EXPERIENCE (All sections to the right) ── */}
      <div id="nosotros">
        <HorizontalScroll>
          <AboutPanel content={content} loading={loading} />
          <div id="plans" className="h-full w-full overflow-hidden">
            <PlansSection plans={plans || []} loading={loading} />
          </div>
          <div id="gallery" className="h-full w-full overflow-hidden">
            <PhotoCarousel slides={slides || []} loading={loading} />
          </div>
          <div className="h-full w-full overflow-hidden">
            <ProfessionalsSection />
          </div>
          <div className="h-full w-full overflow-hidden">
            <ScheduleSection />
          </div>
        </HorizontalScroll>
      </div>

      <a
        href="https://wa.me/56900000000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribenos por WhatsApp"
        className="fixed bottom-6 right-6 z-[70] group"
      >
        <div className="absolute inset-0 rounded-full bg-[#39d353]/30 blur-xl group-hover:bg-[#39d353]/45 transition-colors duration-300" />
        <div className="relative w-14 h-14 rounded-full border border-[#39d353]/70 bg-black/85 backdrop-blur-md flex items-center justify-center text-[#39d353] shadow-[0_0_24px_#39d35388,0_0_52px_#39d35344] group-hover:scale-105 transition-transform duration-200">
          <MessageCircle size={24} strokeWidth={2.2} />
        </div>
      </a>
    </main>
  )
}
