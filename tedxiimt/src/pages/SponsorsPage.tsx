
const sponsors = [
  { id: 'p1', name: 'NovaTech', tier: 'Title', logo: 'https://dummyimage.com/600x200/ffffff/000000&text=NovaTech' },
  { id: 'p2', name: 'GreenForge', tier: 'Gold', logo: 'https://dummyimage.com/600x200/ffffff/000000&text=GreenForge' },
  { id: 'p3', name: 'Skyline', tier: 'Silver', logo: 'https://dummyimage.com/600x200/ffffff/000000&text=Skyline' },
  { id: 'p4', name: 'ByteWave', tier: 'Bronze', logo: 'https://dummyimage.com/600x200/ffffff/000000&text=ByteWave' },
  { id: 'p5', name: 'PixelNexus', tier: 'Bronze', logo: 'https://dummyimage.com/600x200/ffffff/000000&text=PixelNexus' },
]

export default function SponsorsPage() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-black gradient-x">
      <section className="py-24 h-[calc(100vh-68px)]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold">Our Sponsors</h1>
            <p className="mt-4 text-white/70 max-w-2xl mx-auto">We’re grateful to our partners who power TEDxIIMT and help us spread ideas.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sponsors.map((s) => (
              <div key={s.id} className="glass rounded-2xl p-6 text-center hover:border-rose-500/40 transition-colors">
                <img src={s.logo} alt={`${s.name} logo`} className="w-full h-28 object-cover rounded-lg mb-4" />
                <div className="font-semibold">{s.name}</div>
                <div className="text-rose-400 text-sm">{s.tier} Sponsor</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}


