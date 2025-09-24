export default function ContactPage() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-black gradient-x">
      <section className="py-20 border-b border-white/10">
        <div className="mx-auto max-w-4xl px-6">
          <h1 className="text-3xl md:text-5xl font-bold">Contact</h1>
          <p className="mt-4 text-white/70">Reach the TEDxIIMT team for partnerships, volunteering, or general queries.</p>
          <form className="mt-8 glass rounded-2xl p-6 grid gap-4">
            <div>
              <label className="text-sm text-white/70">Name</label>
              <input className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 p-2 text-white outline-none" placeholder="Your name" />
            </div>
            <div>
              <label className="text-sm text-white/70">Email</label>
              <input type="email" className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 p-2 text-white outline-none" placeholder="you@example.com" />
            </div>
            <div>
              <label className="text-sm text-white/70">Message</label>
              <textarea rows={5} className="mt-1 w-full rounded-lg bg-white/5 border border-white/10 p-2 text-white outline-none" placeholder="How can we help?" />
            </div>
            <button className="mt-2 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 w-fit">Send Message</button>
          </form>
          <div className="mt-6 text-white/70 text-sm">Email: tedxiimt@iimt.ac.in • Phone: +91 12345 67890</div>
        </div>
      </section>
    </div>
  )
}


