import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'
import Lenis from 'lenis'
import confetti from 'canvas-confetti'
import { SparklesCore } from '@/components/ui/sparkles'
import { TypewriterEffect } from '@/components/ui/typewriter-effect'
import { FlipWords } from '@/components/ui/flip-words'
import { HeroHighlight, Highlight } from '@/components/ui/hero-highlight'
import { ImagesSlider } from '@/components/ui/images-slider'
import { CardContainer, CardBody, CardItem } from '@/components/ui/3d-card-effect'
import { LampContainer } from '@/components/ui/lamp'

// ── Data ─────────────────────────────────────────────────────────────────────

const TIMELINE = [
  { year: '2011', title: 'I am born', description: '11th of October 2011 the day I am born.', side: 'right', image: '/photos/IMG_4099.png', objectPosition: 'center 40%' },
  { year: '2012', title: 'Chilling in Bayshore', description: 'Our first house in Singapore.', side: 'left',  image: '/photos/IMG_8023.png', objectPosition: 'center 35%' },
  { year: '2013', title: 'Us in Bayshore (again)', description: 'Having fun late at night.', side: 'right', image: '/photos/IMG_6805.png', objectPosition: 'center 30%' },
  { year: '2014', title: 'Cake at a cafe', description: 'Getting my face covered with chocolate cake.', side: 'left',  image: '/photos/IMG_3702.png', objectPosition: 'center 40%' },
  { year: '2015', title: 'Train in New Zealand', description: 'Watching videos on your iPhone 6.', side: 'right', image: '/photos/IMG_9156.png', objectPosition: 'center 30%' },
  { year: '2016', title: 'Out in Singapore', description: 'A picture of us roaming SG.', side: 'left',  image: '/photos/IMG_9173.png', objectPosition: 'center 25%' },
  { year: '2017', title: 'Scotland/London trip', description: 'Feeling cold in the chilly streets of Edinburgh.', side: 'right', image: '/photos/IMG_4044.png', objectPosition: 'center 25%' },
  { year: '2018', title: 'Interlace', description: 'Outside Blk 198.', side: 'left',  image: '/photos/IMG_6692.png', objectPosition: 'center 55%' },
  { year: '2019', title: 'Bangalore', description: 'I got my face painted with a cool dinosaur.', side: 'right', image: '/photos/IMG_8404.png', objectPosition: 'center 30%' },
  { year: '2020', title: 'Glasses swap', description: 'What I would look like with your glasses on.', side: 'left',  image: '/photos/IMG_4962.png', objectPosition: 'center 30%' },
  { year: 'Aug 2021', title: 'Riaan is Born', description: 'Our life changed.', side: 'right', image: '/photos/IMG_2859.jpg', objectPosition: 'center 25%' },
  { year: 'Oct 2022', title: 'Us at the airport', description: 'All of us adjusting to the new normal', side: 'left', image: '/photos/IMG_7093.jpg', objectPosition: 'center 45%' },
  { year: 'May 2023', title: 'Fobisia Y6', description: 'Our first "trip" together.', side: 'right', image: '/photos/IMG_1017.jpg', objectPosition: 'center 18%' },
  { year: 'May 2024', title: 'Us at the airport (part 2)', description: 'On our way back from India.', side: 'left', image: '/photos/IMG_4556.jpg', objectPosition: 'center 22%' },
  { year: 'Apr 2025', title: 'All of us in Dehradun', description: 'Family dinner at Piccolo.', side: 'right', image: '/photos/IMG_9412.jpg', objectPosition: 'center 42%' },
  { year: 'Feb 2026', title: 'Today', description: 'The present. The now. The time.', side: 'left', image: '/photos/E3304A00-FD7E-488A-85F1-1BB7B64B28FA.JPG', objectPosition: '30% center' },
]

const REASONS = [
  { front: 'Your Hugs', back: 'No matter what, your hugs still feel like home.', color: '#FF6B6B' },
  { front: 'Your Ideas', back: 'Every word of advice has changed and shaped me into who I am today.', color: '#4ECDC4' },
  { front: 'Your Laugh', back: 'Your laugh never stops making me smile.', color: '#FFB347' },
  { front: 'Your Strength', back: 'You never give up on any challenge.', color: '#FF4B8C' },
  { front: 'Your Patience', back: 'You have never given up on me.', color: '#7C3AED' },
  { front: 'Your Heart', back: 'Your love is the strongest gift of all time.', color: '#10B981' },
]

const GALLERY_IMAGES = [
  'https://picsum.photos/seed/mothers1/1600/900',
  'https://picsum.photos/seed/flowers2/1600/900',
  'https://picsum.photos/seed/garden3/1600/900',
  'https://picsum.photos/seed/sunset4/1600/900',
  'https://picsum.photos/seed/bloom5/1600/900',
  'https://picsum.photos/seed/warmth6/1600/900',
]

const FLIP_WORDS = ['your hugs.', 'your wisdom.', 'your laugh.', 'your strength.', 'your patience.', 'your heart.']

const CONFETTI_COLORS = ['#FF6B6B', '#FF4B8C', '#FFB347', '#4ECDC4', '#7C3AED', '#10B981']

const TYPEWRITER_WORDS = [
  { text: 'My', className: '!text-white' },
  { text: 'hero,', className: '!text-amber-300' },
  { text: 'my', className: '!text-white' },
  { text: 'best', className: '!text-white' },
  { text: 'friend,', className: '!text-pink-200' },
  { text: 'my', className: '!text-white' },
  { text: 'mama.', className: '!text-amber-300' },
]

// ── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #FF6B6B 0%, #FF4B8C 55%, #C026D3 100%)' }}
    >
      <div className="absolute inset-0 w-full h-full">
        <SparklesCore
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={70}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>

      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <p className="text-white/70 text-sm tracking-[0.3em] uppercase mb-8 font-light">
          Happy Mother's Day
        </p>
        <TypewriterEffect
          words={TYPEWRITER_WORDS}
          className="!text-5xl md:!text-7xl !font-black"
          cursorClassName="!bg-white !h-10 md:!h-16"
        />
        <p className="text-white/60 text-xl max-w-sm mx-auto leading-relaxed mt-8">
          To Mama, who makes every day brighter 🌸
        </p>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/60 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </motion.div>
    </section>
  )
}

// ── Letter ───────────────────────────────────────────────────────────────────

function LetterParagraph({ children, index }: { children: ReactNode; index: number }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.p
      ref={ref}
      initial={{ opacity: 0, y: 35 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
      style={index === 0 ? { fontFamily: "'Caveat', cursive" } : undefined}
      className={
        index === 0
          ? 'text-4xl font-bold text-pink-600'
          : index === 6
          ? 'text-xl italic text-pink-500 mt-4'
          : 'text-xl text-stone-600 leading-relaxed'
      }
    >
      {children}
    </motion.p>
  )
}

function Letter() {
  return (
    <section className="py-24 px-6 min-h-screen flex items-center" style={{ background: '#FFF8F0' }}>
      <div className="max-w-2xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <HeroHighlight
            containerClassName="!h-auto rounded-3xl shadow-2xl border border-amber-100 overflow-hidden"
            className="w-full p-10 md:p-16"
          >
            <div className="absolute top-6 right-8 text-6xl text-stone-100 select-none" aria-hidden="true">
              ♥
            </div>

            <div className="flex items-center gap-4 mb-10">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white text-2xl shadow-md flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #FF6B6B, #FF4B8C)' }}
              >
                ♥
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-stone-400">A letter to</p>
                <p className="text-stone-800 font-semibold text-lg">Mama</p>
              </div>
            </div>

            <div className="space-y-6">
              <LetterParagraph index={0}>Dear Mama,</LetterParagraph>

              <LetterParagraph index={1}>
                I know I may not say it a lot, but —{' '}
                <Highlight className="from-orange-300 to-rose-300 dark:from-orange-400 dark:to-rose-400">
                  Thank You for everything
                </Highlight>
                . Thank you for the late nights. Thank you for the early mornings. Thank you for
                everyday.
              </LetterParagraph>

              <LetterParagraph index={2}>
                Since{' '}
                <Highlight className="from-amber-300 to-orange-300 dark:from-amber-400 dark:to-orange-400">
                  October 11th 2011
                </Highlight>
                , you've always been there by my side. Always with me, even if we were in different
                places. Then,{' '}
                <Highlight className="from-pink-300 to-rose-300 dark:from-pink-400 dark:to-rose-400">
                  August 12th 2021
                </Highlight>
                , our life changed. Riaan was born, and you continued to stay with me, no matter
                what. No matter what happened, you're{' '}
                <Highlight className="from-orange-300 to-rose-300 dark:from-orange-400 dark:to-rose-400">
                  always there for me, always there for us
                </Highlight>
                .
              </LetterParagraph>

              <LetterParagraph index={3}>
                Thank you for allowing me to drink from your Stanley when it's full (even though I
                fill it up after!). And thank you for making us laugh everyday (even if I started the
                day with finishing your Stanley 🙃).
              </LetterParagraph>

              <LetterParagraph index={4}>
                This project barely captures how amazing you are, but I hope you like it.
              </LetterParagraph>

              <LetterParagraph index={5}>&nbsp;</LetterParagraph>

              <LetterParagraph index={6}>Love, Roahan.</LetterParagraph>
            </div>
          </HeroHighlight>
        </motion.div>
      </div>
    </section>
  )
}

// ── Timeline ─────────────────────────────────────────────────────────────────

function TimelineCard({ item, index }: { item: typeof TIMELINE[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const isLeft = item.side === 'left'

  const card3D = (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08, ease: 'easeOut' }}
    >
      <CardContainer containerClassName="!py-2">
        <CardBody className="!w-full !h-auto bg-white rounded-2xl shadow-xl border border-stone-100 p-6">
          <CardItem translateZ={50} className="!w-full mb-3">
            <span
              className="inline-block px-3 py-1 rounded-full text-white text-sm font-bold"
              style={{ background: 'linear-gradient(135deg, #FF6B6B, #FF4B8C)' }}
            >
              {item.year}
            </span>
          </CardItem>

          <CardItem translateZ={40} className="!w-full mb-2">
            <h3 className="text-stone-800 font-bold text-xl">{item.title}</h3>
          </CardItem>

          <CardItem translateZ={30} className="!w-full mb-4">
            <p className="text-stone-500 text-sm leading-relaxed">{item.description}</p>
          </CardItem>

          <CardItem translateZ={60} className="!w-full">
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                className="rounded-xl h-56 w-full object-cover"
                style={{ objectPosition: item.objectPosition }}
              />
            ) : (
              <div
                className="rounded-xl h-56 w-full flex items-center justify-center text-white/80 text-sm font-medium gap-2"
                style={{ background: 'linear-gradient(135deg, #FFB347, #FF6B6B)' }}
              >
                📷 Add a photo
              </div>
            )}
          </CardItem>
        </CardBody>
      </CardContainer>
    </motion.div>
  )

  return (
    <div ref={ref} className="relative mb-4 pl-10 md:pl-0">
      <div
        className="absolute left-0 top-12 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full border-4 border-white shadow-md z-10"
        style={{ background: 'linear-gradient(135deg, #FF6B6B, #FF4B8C)' }}
      />

      <div className="hidden md:flex items-start">
        <div className="w-5/12 flex justify-end pr-10">{isLeft && card3D}</div>
        <div className="w-2/12" />
        <div className="w-5/12 pl-10">{!isLeft && card3D}</div>
      </div>

      <div className="md:hidden">{card3D}</div>
    </div>
  )
}

function Timeline() {
  return (
    <section className="py-24 px-6 bg-stone-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold text-stone-800 mb-3">Our Journey</h2>
          <p className="text-stone-400 text-lg">A few of my favourite memories with you</p>
        </motion.div>

        <div className="relative">
          <div
            className="absolute left-2 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5"
            style={{ background: 'linear-gradient(to bottom, #FF6B6B, #FF4B8C, #C026D3)' }}
          />
          {TIMELINE.map((item, i) => (
            <TimelineCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Gallery ──────────────────────────────────────────────────────────────────

function Gallery() {
  return (
    <ImagesSlider
      images={GALLERY_IMAGES}
      className="h-[70vh] min-h-[500px] bg-stone-900"
    >
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-50 relative flex flex-col items-center justify-center text-center px-6"
      >
        <p className="text-white/70 text-sm tracking-[0.3em] uppercase mb-4">Photo Gallery</p>
        <h2
          className="text-white font-black mb-4"
          style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', lineHeight: 1.1 }}
        >
          Our Memories
        </h2>
        <p className="text-white/60 text-xl">Moments I'll treasure forever</p>
      </motion.div>
    </ImagesSlider>
  )
}

// ── Reasons ──────────────────────────────────────────────────────────────────

function FlipCard({ reason, index }: { reason: typeof REASONS[number]; index: number }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="aspect-[4/3] cursor-pointer select-none"
      style={{ perspective: '1200px' }}
      onClick={() => setFlipped(f => !f)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: 'easeInOut' }}
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center text-white text-center p-6 shadow-xl"
          style={{ background: reason.color, backfaceVisibility: 'hidden' }}
        >
          <span className="text-5xl mb-4">♥</span>
          <h3 className="text-2xl font-bold mb-2">{reason.front}</h3>
          <p className="text-white/60 text-xs tracking-wider uppercase">Tap to reveal</p>
        </div>

        <div
          className="absolute inset-0 rounded-2xl flex items-center justify-center text-white text-center p-8 shadow-xl"
          style={{
            background: reason.color,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            filter: 'brightness(0.85)',
          }}
        >
          <p className="text-lg font-medium leading-relaxed">{reason.back}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

function Reasons() {
  return (
    <section className="py-24 px-6 bg-stone-50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-baseline justify-center flex-wrap gap-x-2 text-4xl md:text-5xl font-bold text-stone-800 mb-3">
            <span>I love you for</span>
            <FlipWords
              words={FLIP_WORDS}
              duration={2500}
              className="!text-4xl md:!text-5xl !font-bold !text-pink-600"
            />
          </div>
          <p className="text-stone-400 text-lg">Tap each card to reveal a message</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((r, i) => (
            <FlipCard key={i} reason={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const confettiFired = useRef(false)

  useEffect(() => {
    if (inView && !confettiFired.current) {
      confettiFired.current = true
      const end = Date.now() + 4500

      const frame = () => {
        confetti({ particleCount: 6, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, colors: CONFETTI_COLORS })
        confetti({ particleCount: 6, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, colors: CONFETTI_COLORS })
        if (Date.now() < end) requestAnimationFrame(frame)
      }
      frame()
    }
  }, [inView])

  return (
    <div ref={ref}>
      <LampContainer className="!rounded-none">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="flex flex-col items-center text-center"
        >
          <motion.div
            className="text-7xl mb-6"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            ♥
          </motion.div>
          <h2
            className="font-black text-white leading-none mb-4"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)' }}
          >
            I love you, Mama.
          </h2>
          <p className="text-slate-400 text-xl max-w-md">
            Happy Mother's Day — today and every day 🌸
          </p>
        </motion.div>
      </LampContainer>
    </div>
  )
}

// ── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  useEffect(() => {
    const lenis = new Lenis()
    let rafId: number

    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <main>
      <Hero />
      <Letter />
      <Timeline />
      <Gallery />
      <Reasons />
      <Footer />
    </main>
  )
}
