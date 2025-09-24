type Speaker = { id: string; name: string; role: string; bio: string; avatar: string }

const speakers: Speaker[] = [
  { id: 's1', name: 'Aarav Mehta', role: 'AI Researcher', bio: 'Designs empathetic AI systems that augment human potential and protect agency.', avatar: 'https://i.pravatar.cc/200?img=12' },
  { id: 's2', name: 'Sara Kapoor', role: 'Urban Planner', bio: 'Builds regenerative cities that heal people and the planet.', avatar: 'https://i.pravatar.cc/200?img=31' },
  { id: 's3', name: 'Kabir Rao', role: 'Founder, GritWorks', bio: 'Helps teams turn failures into fuel using resilience frameworks.', avatar: 'https://i.pravatar.cc/200?img=55' },
  { id: 's4', name: 'Isha Verma', role: 'Behavioral Scientist', bio: 'Studies micro-acts of courage and habit formation.', avatar: 'https://i.pravatar.cc/200?img=5' },
  { id: 's5', name: 'Ryan Sen', role: 'Biohacker', bio: 'Explores the frontier of biology and personal performance.', avatar: 'https://i.pravatar.cc/200?img=15' },
  { id: 's6', name: 'Neha Sharma', role: 'Educator', bio: 'Reimagines classrooms as studios for curiosity and craft.', avatar: 'https://i.pravatar.cc/200?img=47' },
]

export default function SpeakersPage() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-black gradient-x">
      <section className="py-20 h-[calc(100vh-68px)]">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="text-3xl md:text-5xl font-bold">Speakers</h1>
          <p className="mt-4 text-white/70 max-w-2xl">A curated lineup of voices across arts, science, design, and leadership.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {speakers.map((s) => (
              <div key={s.id} className="glass rounded-2xl p-6 hover:border-rose-500/40 transition-colors">
                <div className="flex items-center gap-4">
                  <img src={s.avatar} alt={s.name} className="h-16 w-16 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold">{s.name}</div>
                    <div className="text-rose-400 text-sm">{s.role}</div>
                  </div>
                </div>
                <p className="text-white/70 text-sm mt-4">{s.bio}</p>
                <div className="mt-4 text-right">
                  <button className="text-sm px-3 py-1.5 bg-rose-600 hover:bg-rose-500 rounded-md">View Talk</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}


