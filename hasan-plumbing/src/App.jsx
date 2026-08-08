import { useState } from 'react'
import {
  Phone, MapPin, Wrench, Droplet, ShowerHead, Waves,
  ClipboardCheck, Timer, MessageCircle, Send, CheckCircle2
} from 'lucide-react'

const WEB3FORMS_KEY = '345cbda8-4d98-4d3b-82ae-59759d802d61'

const PHONE = '076660 56664'
const PHONE_TEL = '+917666056664'
const ADDRESS = '164, Walkeshwar Rd, Grant Road West, Walkeshwar, Malabar Hill, Mumbai, Maharashtra 400006'
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Hasan+Plumbing+Works+Walkeshwar+Mumbai'

const services = [
  { icon: Droplet, title: 'Leak & pipe repair', desc: 'Burst pipes, dripping taps and hidden leaks fixed same day.' },
  { icon: Wrench, title: 'Fitting installation', desc: 'Taps, mixers, geysers and sanitary fittings installed and sealed.' },
  { icon: Waves, title: 'Drainage & blockage', desc: 'Chokes cleared in kitchen, bathroom and society drain lines.' },
  { icon: ShowerHead, title: 'Bathroom plumbing', desc: 'Full bathroom line work for renovations and new fit-outs.' },
  { icon: ClipboardCheck, title: 'Water tank service', desc: 'Overhead and underground tank cleaning and float valve repair.' },
  { icon: Timer, title: 'Emergency call-outs', desc: 'Fast response for urgent leaks across Malabar Hill and nearby.' },
]

const hours = [
  ['Monday', '9:00 am – 8:00 pm'],
  ['Tuesday', '9:00 am – 8:00 pm'],
  ['Wednesday', '9:00 am – 8:00 pm'],
  ['Thursday', '9:00 am – 8:00 pm'],
  ['Friday', '9:00 am – 8:00 pm'],
  ['Saturday', '9:00 am – 8:00 pm'],
  ['Sunday', '9:00 am – 8:00 pm'],
]

const trustPoints = ['Licensed & insured', 'Upfront pricing, no surprises', 'Same-day emergency response']

function HeroIllustration() {
  return (
    <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="hero-illustration">
      <circle cx="130" cy="130" r="128" fill="#E3DFD1" />
      <circle cx="130" cy="130" r="98" fill="none" stroke="#C7BDA0" strokeWidth="1" strokeDasharray="2 6" />
      <path d="M50 150 H100 V80 H170" stroke="#3A5A6B" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M170 80 H210" stroke="#B5651D" strokeWidth="10" strokeLinecap="round" fill="none" />
      <circle cx="50" cy="150" r="9" fill="#F8F5EE" stroke="#3A5A6B" strokeWidth="4" />
      <circle cx="170" cy="80" r="9" fill="#F8F5EE" stroke="#B5651D" strokeWidth="4" />
      <circle cx="210" cy="80" r="9" fill="#F8F5EE" stroke="#B5651D" strokeWidth="4" />
      <rect x="94" y="150" width="60" height="40" rx="4" fill="#13262A" />
      <circle cx="124" cy="170" r="9" fill="none" stroke="#EFEBE1" strokeWidth="3" />
    </svg>
  )
}

function PipeRoute() {
  return (
    <svg className="pipe-route" viewBox="0 0 920 46" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M0 23 H120 V8 H340 V38 H560 V23 H780 V8 H920"
        stroke="#B5651D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[[0, 23], [120, 8], [340, 38], [560, 23], [780, 8], [920, 8]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5.5" fill="#EFEBE1" stroke="#B5651D" strokeWidth="2.5" />
      ))}
    </svg>
  )
}

function BookingForm({ selectedService, setSelectedService }) {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    const form = e.target
    const data = new FormData(form)
    data.append('access_key', WEB3FORMS_KEY)
    data.append('subject', `New booking request — ${data.get('service')}`)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      const result = await res.json()
      if (result.success) {
        setStatus('success')
        form.reset()
        setSelectedService(services[0].title)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="form-success">
        <CheckCircle2 size={22} />
        <div>
          <h3>Request sent</h3>
          <p>Hasan Plumbing Works will call you back to confirm the booking.</p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={() => setStatus('idle')}>
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Name
          <input type="text" name="name" required placeholder="Your name" />
        </label>
        <label>
          Phone number
          <input type="tel" name="phone" required placeholder="10-digit mobile number" />
        </label>
      </div>

      <label>
        Service needed
        <select name="service" value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
          {services.map((s) => (
            <option key={s.title} value={s.title}>{s.title}</option>
          ))}
        </select>
      </label>

      <div className="form-row">
        <label>
          Preferred date
          <input type="date" name="preferred_date" />
        </label>
        <label>
          Preferred time
          <select name="preferred_time" defaultValue="Morning">
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
            <option>Emergency — as soon as possible</option>
          </select>
        </label>
      </div>

      <label>
        Address / flat details
        <input type="text" name="address" placeholder="Building, floor, area" />
      </label>

      <label>
        Anything else to add
        <textarea name="message" rows="3" placeholder="Describe the issue briefly"></textarea>
      </label>

      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        <Send size={16} /> {status === 'sending' ? 'Sending…' : 'Request booking'}
      </button>
      {status === 'error' && <p className="form-error">Something went wrong. Please call {PHONE} instead.</p>}
    </form>
  )
}

export default function App() {
  const [selectedService, setSelectedService] = useState(services[0].title)

  function goToBooking(title) {
    setSelectedService(title)
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div>
      <header className="site-header">
        <div className="wrap header-row">
          <div className="brand-block">
            <span className="brand-en font-display">Hasan Plumbing Works</span>
            <span className="brand-hi font-hindi">हसन प्लंबिंग वर्क्स</span>
          </div>
          <span className="status-pill">
            <span className="status-dot" />
            Open today · 9 am – 8 pm
          </span>
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-inner">
          <div>
            <div className="rating-row">
              <span className="stars">★★★★☆</span>
              <span>4.5 (22 reviews)</span>
              <span>·</span>
              <span>Plumber · Malabar Hill</span>
            </div>

            <h1>Fast, reliable<br />plumbing repairs.</h1>
            <p className="hi-line">विश्वसनीय प्लंबिंग सेवा</p>
            <p className="tag">
              Serving Walkeshwar, Malabar Hill and Grant Road West for leak repairs,
              fittings, tank cleaning and emergency call-outs.
            </p>

            <div className="cta-row">
              <a className="btn btn-primary" href={`tel:${PHONE_TEL}`}>
                <Phone size={17} /> Call {PHONE}
              </a>
              <a className="btn btn-secondary" href={MAPS_URL} target="_blank" rel="noreferrer">
                <MapPin size={17} /> Get directions
              </a>
            </div>

            <ul className="trust-bar">
              {trustPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="hero-visual">
            <HeroIllustration />
          </div>
        </div>
        <div className="wrap"><PipeRoute /></div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <p className="section-label">What we fix</p>
          <h2>Services</h2>
          <p className="section-sub">Tap a service to start a booking request below.</p>
          <div className="services-grid">
            {services.map(({ icon: Icon, title, desc }) => (
              <button type="button" className="service-card" key={title} onClick={() => goToBooking(title)}>
                <div className="service-icon"><Icon size={18} /></div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="booking">
        <div className="wrap">
          <p className="section-label">Book a visit</p>
          <h2>Request a booking</h2>
          <p className="section-sub">Fill this in and Hasan Plumbing Works gets it by email straightaway.</p>
          <BookingForm selectedService={selectedService} setSelectedService={setSelectedService} />
        </div>
      </section>

      <section className="about-strip">
        <div className="wrap section">
          <div className="about-grid">
            <div>
              <p className="section-label">Why Hasan Plumbing Works</p>
              <h2 className="font-display" style={{ color: '#F8F5EE' }}>Local, quick and upfront about cost.</h2>
              <p>
                A neighbourhood plumbing service on Walkeshwar Road, known locally for
                turning up on time and explaining the job before starting work.
                No middlemen, no hidden charges.
              </p>
            </div>
            <div className="stat-list">
              <div className="stat"><span className="stat-num">4.5</span><span className="stat-label">average rating from 22 reviews</span></div>
              <div className="stat"><span className="stat-num">7</span><span className="stat-label">days a week, 9 am – 8 pm</span></div>
              <div className="stat"><span className="stat-num">400006</span><span className="stat-label">Malabar Hill &amp; Walkeshwar pin code covered</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="wrap">
          <p className="section-label">Get in touch</p>
          <h2>Contact &amp; hours</h2>
          <div className="contact-grid">
            <div className="contact-card">
              <h3>Reach us</h3>
              <a className="contact-line" href={`tel:${PHONE_TEL}`}>
                <Phone size={16} /> {PHONE}
              </a>
              <a className="contact-line" href={`https://wa.me/${PHONE_TEL.replace('+', '')}`} target="_blank" rel="noreferrer">
                <MessageCircle size={16} /> Message on WhatsApp
              </a>
              <div className="contact-line">
                <MapPin size={16} /> {ADDRESS}
              </div>
            </div>
            <div className="contact-card">
              <h3>Hours</h3>
              {hours.map(([day, time]) => (
                <div className="hours-row" key={day}>
                  <span>{day}</span>
                  <span>{time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer wrap">
        <span>Hasan Plumbing Works · Walkeshwar, Mumbai</span>
        <a href={MAPS_URL} target="_blank" rel="noreferrer">View on Google Maps →</a>
      </footer>
    </div>
  )
}
