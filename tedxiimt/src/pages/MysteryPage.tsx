
export default function MysteryPage() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-black gradient-x">
      <section className="py-24 h-[calc(100vh-68px)]">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="text-7xl text-rose-500/60 font-extrabold">?</div>
            <h1 className="mt-4 text-3xl md:text-5xl font-bold">The Mystery Awaits</h1>
            <p className="mt-4 text-white/70 max-w-2xl mx-auto">We're preparing something special that will challenge your perspective, ignite your curiosity, and leave you questioning everything you thought you knew.</p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="glass rounded-xl p-6"><div className="text-3xl text-rose-500 mb-4">🔍</div><h4 className="text-lg font-semibold mb-2">Discover</h4><p className="text-gray-400 text-sm">Uncover hidden truths and revolutionary ideas</p></div>
              <div className="glass rounded-xl p-6"><div className="text-3xl text-rose-500 mb-4">🧩</div><h4 className="text-lg font-semibold mb-2">Connect</h4><p className="text-gray-400 text-sm">Piece together the puzzle of innovation</p></div>
              <div className="glass rounded-xl p-6"><div className="text-3xl text-rose-500 mb-4">💡</div><h4 className="text-lg font-semibold mb-2">Transform</h4><p className="text-gray-400 text-sm">Experience ideas that change everything</p></div>
            </div>
          </div>
        </section>
      </div>
  )
}


