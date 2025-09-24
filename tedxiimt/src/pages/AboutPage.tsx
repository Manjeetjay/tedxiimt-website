export default function AboutPage() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-black gradient-x">
      <section className="py-20 h-[calc(100vh-68px)]">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="text-3xl md:text-5xl font-bold">About TEDxIIMT</h1>
          <p className="mt-4 text-white/70 max-w-3xl">TEDxIIMT is an independently organized TED event hosted at IIMT University. We amplify ideas worth spreading from innovators, creators, and changemakers. Our mission is to inspire action and unlock possibility through stories and science.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-10 justify-center items-center text-center">
            <div className="glass rounded-2xl p-6 h-62 flex flex-col items-center justify-center">
              <h3 className="font-semibold mb-2">Our Theme</h3>
              <p className="text-white/70 text-sm align-middle">Identity, innovation, and the invisible forces that shape us.</p>
            </div>
            <div className="glass rounded-2xl p-6 h-62 flex flex-col items-center justify-center">
              <h3 className="font-semibold mb-2">Our Audience</h3>
              <p className="text-white/70 text-sm align-middle">Students, entrepreneurs, artists, educators, and curious minds.</p>
            </div>
            <div className="glass rounded-2xl p-6 h-62 flex flex-col items-center justify-center">
              <h3 className="font-semibold mb-2">Format</h3>
              <p className="text-white/70 text-sm align-middle">Live talks, performances, interactive installations, and community.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl md:text-3xl font-bold">Why TEDx?</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="glass rounded-2xl p-6"><p className="text-white/70">TEDx licenses empower local communities to curate and share ideas grounded in their unique context while adhering to TED’s spirit of authenticity and rigor.</p></div>
            <div className="glass rounded-2xl p-6"><p className="text-white/70">We’re committed to spotlighting voices that are often overlooked and creating a stage where ideas can meet action.</p></div>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl md:text-3xl font-bold">Our Vision</h2>
          <p className="mt-4 text-white/70 max-w-3xl">We envision a world where every individual has access to transformative ideas, fostering a community that is curious, innovative, and driven to make a positive impact. TEDxIIMT strives to be a catalyst for intellectual growth and societal betterment, inspiring our audience to think critically, challenge norms, and embrace new perspectives.</p>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl md:text-3xl font-bold">Our Impact</h2>
          <p className="mt-4 text-white/70 max-w-3xl">Since its inception, TEDxIIMT has brought together diverse voices and engaged a passionate audience. Our events have sparked numerous discussions, initiated collaborations, and empowered individuals to pursue their dreams. We measure our success not just by attendance, but by the lasting echoes of the ideas shared on our stage.</p>
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Community Growth</h3>
              <p className="text-white/70 text-sm">Fostering a vibrant community of thinkers and doers.</p>
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Idea Dissemination</h3>
              <p className="text-white/70 text-sm">Spreading powerful ideas to a wider audience.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold">Join Us</h2>
          <p className="mt-4 text-white/70 max-w-3xl mx-auto">Be a part of the TEDxIIMT journey. Whether as an attendee, speaker, or volunteer, your contribution helps us bring inspiring ideas to life.</p>
          <a href="/schedule#tickets" className="mt-8 inline-block px-6 py-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold">Get Your Tickets</a>
        </div>
      </section>
    </div>
  )
}


