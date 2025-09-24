type Member = { id: string; name: string; role: string; avatar: string }

const team: Member[] = [
  { id: 't1', name: 'Ananya Gupta', role: 'Curator', avatar: 'https://i.pravatar.cc/200?img=10' },
  { id: 't2', name: 'Rohit Jain', role: 'Co-Curator', avatar: 'https://i.pravatar.cc/200?img=2' },
  { id: 't3', name: 'Maya Iyer', role: 'Production Lead', avatar: 'https://i.pravatar.cc/200?img=20' },
  { id: 't4', name: 'Dev Patel', role: 'Sponsorship Lead', avatar: 'https://i.pravatar.cc/200?img=22' },
  { id: 't5', name: 'Nisha Khan', role: 'Design Lead', avatar: 'https://i.pravatar.cc/200?img=26' },
  { id: 't6', name: 'Arjun Verma', role: 'Community Lead', avatar: 'https://i.pravatar.cc/200?img=40' },
]

export default function TeamPage() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-black gradient-x">
      <section className="py-20 h-[calc(100vh-68px)]">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="text-3xl md:text-5xl font-bold">Team</h1>
          <p className="mt-4 text-white/70 max-w-2xl">Students and mentors crafting an unforgettable TEDx experience.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {team.map((m) => (
              <div key={m.id} className="glass rounded-2xl p-6 text-center">
                <img src={m.avatar} alt={m.name} className="h-24 w-24 rounded-full object-cover mx-auto" />
                <div className="mt-4 font-semibold">{m.name}</div>
                <div className="text-rose-400 text-sm">{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}


