import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 py-12">
      <div className="mx-auto max-w-7xl px-6 grid gap-8 md:grid-cols-3">
        <div>
          <h4 className="text-rose-500 font-semibold">About Us</h4>
          <p className="text-white/70 text-sm mt-2">TEDxIIMT is an independently organized TED event hosted at IIMT University, bringing together thinkers, creators, and changemakers.</p>
        </div>
        <div>
          <h4 className="text-rose-500 font-semibold">Quick Links</h4>
          <div className="grid grid-cols-2 gap-x-8">
            <ul className="text-white/70 text-sm mt-2 space-y-2">
              <li><Link className="hover:text-rose-400" to="/">Home</Link></li>
              <li><Link className="hover:text-rose-400" to="/about">About</Link></li>
              <li><Link className="hover:text-rose-400" to="/speakers">Speakers</Link></li>
              <li><Link className="hover:text-rose-400" to="/schedule">Schedule</Link></li>
              <li><Link className="hover:text-rose-400" to="/tickets">Tickets</Link></li>
            </ul>
            <ul className="text-white/70 text-sm mt-2 space-y-2">
              <li><Link className="hover:text-rose-400" to="/venue">Venue</Link></li>
              <li><Link className="hover:text-rose-400" to="/team">Team</Link></li>
              <li><Link className="hover:text-rose-400" to="/faq">FAQ</Link></li>
              <li><Link className="hover:text-rose-400" to="/sponsors">Sponsors</Link></li>
              <li><Link className="hover:text-rose-400" to="/mystery">Mystery</Link></li>
            </ul>
          </div>
        </div>
        <div>
          <h4 className="text-rose-500 font-semibold">Contact</h4>
          <p className="text-white/70 text-sm mt-2">Email: <a className="hover:text-rose-400" href="mailto:tedxiimt@iimt.ac.in">tedxiimt@iimt.ac.in</a></p>
          <p className="text-white/70 text-sm">Phone: <a className="hover:text-rose-400" href="tel:+911234567890">+91 12345 67890</a></p>
        </div>
      </div>
      <div className="mt-10 text-center text-white/40 text-xs">© 2025 TEDxIIMT. All rights reserved.</div>
    </footer>
  )
}


