import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { Float, OrbitControls, PerspectiveCamera, Sparkles, Text } from '@react-three/drei'
import { motion } from 'framer-motion'

const speakers = [
  { id: 's1', name: 'Aarav Mehta', title: 'AI for Humanity', avatar: 'https://i.pravatar.cc/200?img=12', talk: 'Designing empathetic AI that elevates human potential.' },
  { id: 's2', name: 'Sara Kapoor', title: 'Cities that Heal', avatar: 'https://i.pravatar.cc/200?img=31', talk: 'Urban design that makes us kinder, calmer, connected.' },
  { id: 's3', name: 'Kabir Rao', title: 'Failure as Fuel', avatar: 'https://i.pravatar.cc/200?img=55', talk: 'How to transform setbacks into superpowers.' },
  { id: 's4', name: 'Isha Verma', title: 'Micro-acts of Courage', avatar: 'https://i.pravatar.cc/200?img=5', talk: 'Tiny daily choices that rewrite our lives.' },
]

const sponsors = [
  { id: 'p1', name: 'NovaTech', tier: 'Title', logo: 'https://dummyimage.com/300x120/ffffff/000000&text=NovaTech' },
  { id: 'p2', name: 'GreenForge', tier: 'Gold', logo: 'https://dummyimage.com/300x120/ffffff/000000&text=GreenForge' },
  { id: 'p3', name: 'Skyline', tier: 'Silver', logo: 'https://dummyimage.com/300x120/ffffff/000000&text=Skyline' },
  { id: 'p4', name: 'ByteWave', tier: 'Bronze', logo: 'https://dummyimage.com/300x120/ffffff/000000&text=ByteWave' },
]

function LayeredWord({ text, color = '#e11d48', depth = 20, gap = 0.03, fontSize = 2.2 }: { text: string; color?: string; depth?: number; gap?: number; fontSize?: number }) {
  const layers = Array.from({ length: depth })
  return (
    <group>
      {layers.map((_, i) => (
        <Text
          key={i}
          position={[0, 0, -i * gap]}
          fontSize={fontSize}
          letterSpacing={-0.02}
          anchorX="center"
          anchorY="middle"
        >
          {text}
          <meshStandardMaterial color={i === 0 ? color : '#30010b'} emissive={i === 0 ? color : '#1a0007'} emissiveIntensity={i === 0 ? 0.9 : 0.2} metalness={i === 0 ? 0.8 : 0.4} roughness={i === 0 ? 0.3 : 0.8} transparent={false} depthWrite side={2 as any} />
        </Text>
      ))}
    </group>
  )
}

function SpinningGroup() {
  const groupRef = useRef<any>(null)
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12 // slower spin
    }
  })
  return (
    <group ref={groupRef}>
      {/* Layered 3D wordmark */}
      <LayeredWord text="TEDxIIMT" fontSize={2.6} />
    </group>
  )
}

function HeroScene() {
  return (
    <>
      {/* Backdrop color and subtle fog */}
      <color attach="background" args={["#0a0a0a"]} />
      <fog attach="fog" args={["#0a0a0a", 12, 40]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 6, 5]} intensity={1.2} castShadow />
      <PerspectiveCamera makeDefault position={[0, 0, 16]} fov={50} />
      {/* Large backdrop panel so model backside never looks see-through */}
      <mesh position={[0, 0, -6]} receiveShadow>
        <planeGeometry args={[60, 40]} />
        <meshStandardMaterial color="#0b0b0b" transparent={false} depthWrite side={2} />
      </mesh>
      <Float speed={0.8} rotationIntensity={0.15} floatIntensity={0.4}>
        <SpinningGroup />
      </Float>
      <Sparkles count={100} speed={0.3} size={1.5} opacity={0.5} color="#fda4af" scale={[30, 18, 8]} />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.2} />
    </>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-black gradient-x">
      {/* Hero */}
      <section className="relative h-[calc(100vh-68px)] w-full">
        <div className="relative z-10 mx-auto max-w-7xl px-6 h-full flex items-center justify-center">
          <div className="max-w-2xl relative z-20">
            <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="text-4xl md:text-6xl font-extrabold tracking-tight">Ideas Worth <span className="text-rose-500">Spreading</span></motion.h1>
            <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.1}} className="mt-4 text-white/70 text-base md:text-lg">A celebration of voices that matter. Explore innovation, inspiration, and identity at TEDxIIMT.</motion.p>
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.2}} className="mt-8 flex justify-center items-center gap-4">
              <a href="#tickets" className="px-6 py-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold">Notify Me</a>
              <a href="#speakers" className="px-6 py-3 rounded-lg border border-white/20 hover:border-white/40 text-white">View Speakers</a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative py-20">
        <div className="absolute inset-0 pointer-events-none opacity-40" aria-hidden>
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-rose-600 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">About <span className="text-rose-500">TEDxIIMT</span></h2>
            <p className="mt-4 text-white/70 max-w-2xl mx-auto">Independently organized TED event at IIMT University bringing together brilliant minds to share ideas worth spreading.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass rounded-2xl p-6"><div className="text-rose-400 text-3xl mb-2">✦</div><h3 className="font-semibold">Innovation</h3><p className="text-sm text-white/70 mt-2">Showcasing groundbreaking ideas and technologies.</p></div>
            <div className="glass rounded-2xl p-6"><div className="text-rose-400 text-3xl mb-2">✦</div><h3 className="font-semibold">Inspiration</h3><p className="text-sm text-white/70 mt-2">Stories that motivate and drive positive change.</p></div>
            <div className="glass rounded-2xl p-6"><div className="text-rose-400 text-3xl mb-2">✦</div><h3 className="font-semibold">Community</h3><p className="text-sm text-white/70 mt-2">Building a network of curious, courageous people.</p></div>
          </div>
        </div>
      </section>

      {/* Speakers */}
      <section id="speakers" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Featured <span className="text-rose-500">Speakers</span></h2>
            <p className="mt-4 text-white/70 max-w-2xl mx-auto">Discover the voices behind transformative ideas at this year’s event.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {speakers.map((s) => (
              <div key={s.id} className="glass rounded-2xl p-6 text-center hover:border-rose-500/40 transition-colors">
                <img src={s.avatar} alt={s.name} className="h-20 w-20 rounded-full mx-auto mb-4 object-cover" />
                <div className="font-semibold">{s.name}</div>
                <div className="text-rose-400 text-sm">{s.title}</div>
                <p className="text-white/70 text-sm mt-3">{s.talk}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mystery CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="glass rounded-3xl p-10 md:p-14 text-center">
            <div className="text-6xl text-rose-500/60 font-extrabold">?</div>
            <h3 className="mt-4 text-2xl md:text-3xl font-semibold">Something Extraordinary is Coming</h3>
            <p className="mt-3 text-white/70 max-w-2xl mx-auto">We’re preparing a revelation that will spark curiosity and challenge your perspective. Stay tuned.</p>
            <div className="mt-8 flex justify-center gap-3"><span className="h-2 w-2 rounded-full bg-rose-500" /><span className="h-2 w-2 rounded-full bg-rose-500" /><span className="h-2 w-2 rounded-full bg-rose-500" /></div>
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section id="sponsors" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Our <span className="text-rose-500">Sponsors</span></h2>
            <p className="mt-4 text-white/70 max-w-2xl mx-auto">We’re grateful to our amazing partners who make TEDxIIMT possible.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sponsors.map((p) => (
              <div key={p.id} className="glass rounded-2xl p-6 text-center hover:border-rose-500/40 transition-colors">
                <img src={p.logo} alt={`${p.name} logo`} className="w-full h-20 object-cover rounded-lg mb-4" />
                <div className="font-semibold">{p.name}</div>
                <div className="text-rose-400 text-sm">{p.tier} Sponsor</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20">
        <div className="absolute inset-0 pointer-events-none opacity-40" aria-hidden>
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-rose-600 blur-[120px]" />
        </div>
        <div className="mx-auto max-w-4xl px-6 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked <span className="text-rose-500">Questions</span></h2>
            <p className="mt-4 text-white/70 max-w-2xl mx-auto">Find quick answers to common questions about TEDxIIMT.</p>
          </div>
          <div className="mt-8 space-y-4">
            {faqs.map((f, i) => (
              <details key={i} className="glass rounded-xl p-5">
                <summary className="cursor-pointer font-semibold text-white/90">{f.q}</summary>
                <p className="mt-2 text-white/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const faqs = [
  { q: 'What is TEDx?', a: 'TEDx events are independently organized under license from TED, designed to share ideas in communities around the world.' },
  { q: 'Are talks recorded?', a: 'Yes, talks are recorded subject to speaker permissions and may be published online.' },
  { q: 'Is there a student discount?', a: 'Yes. Bring a valid student ID to avail student pricing during Early Bird and Standard phases.' },
  { q: 'Accessibility options?', a: 'Wheelchair access, assistive listening, and reserved seating are available. Contact us for other needs.' },
];


