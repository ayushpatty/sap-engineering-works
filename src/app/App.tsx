import { useState, useEffect, useRef, type FormEvent } from "react";
import {
  Menu, X, Phone, MessageCircle, MapPin, Mail,
  CheckCircle, Settings, Wrench, Flame, Shuffle, ChevronLeft, ChevronRight,
  Award, BadgeCheck, Star, Download, Expand, ArrowUpRight, FileText
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import "../styles/homepage.css";

const PHONE = "8919923633";
const WA_NUM = "918919923633";
const EMAIL = "info@sapengineeringworks.in";
const FORM_ENDPOINT = "https://formspree.io/f/mrpeprkj";
const ADDRESS = "Road No. 3, Alkapuri Colony, Kothapet, Hyderabad, Telangana – 500035";
const NAV = ["About", "Services", "Products", "Gallery", "Certifications", "Testimonials", "Contact"];

function SapLogo() {
  return (
    <a className="brand" href="#hero" aria-label="SAP Engineering Works home">
      <img src="/logo.png" alt="" width="46" height="46" />
      <span>SAP <small>Engineering Works</small></span>
    </a>
  );
}

function Eyebrow({ label }: { label: string }) {
  return <p className="eyebrow">{label}</p>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="shell header-row">
        <SapLogo />
        <button ref={menuButton} className="menu-toggle" type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" className="site-nav" aria-label="Main navigation" data-open={menuOpen}>
          {NAV.slice(0, -1).map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <a className="action action-dark" href="#contact" onClick={() => setMenuOpen(false)}>Request a quote</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <img className="hero-image" src="/product/product-1.webp" alt=""
        fetchPriority="high" width="1440" height="1029" />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <Eyebrow label="Industrial manufacturing · Hyderabad" />
          <h1 id="hero-heading">Industrial pipe<br className="hero-break" /> fittings &amp;<br className="hero-break" /> <em>fabrication.</em></h1>
          <p>Flanges, IBR and non-IBR pipe fittings, steel fabrication and pipe spools. Manufactured in Hyderabad and supplied across India.</p>
          <div className="hero-actions">
            <a className="action action-gold" href="#products">Explore products <ArrowUpRight aria-hidden="true" /></a>
            <a className="action action-glass" href="#contact">Request a quote</a>
          </div>
        </div>
        <a className="hero-photo-link" href="#products">Industrial flanges <ArrowUpRight aria-hidden="true" /></a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section section-paper">
      <div className="shell about-grid">
        <div data-reveal>
          <Eyebrow label="About SAP Engineering Works" />
          <h2>From individual fittings to complete assemblies</h2>
          <p className="section-lead">We manufacture pipe fittings and flanges and build custom steel fabrications for industrial projects across India.</p>
          <ul className="about-list">
            {["IBR and non-IBR components", "Custom engineering support", "Pan-India supply"].map((item) => (
              <li key={item}><CheckCircle aria-hidden="true" />{item}</li>
            ))}
          </ul>
        </div>
        <figure className="about-photo" data-reveal>
          <img src="/gallery/gallery-6.jpeg" alt="Team checking flange dimensions" loading="lazy" />
          <figcaption>Dimensional inspection</figcaption>
        </figure>
      </div>
    </section>
  );
}

const STATS = [
  ["54+", "Clients served"],
  ["5+", "Industries served"],
  ["1,000+", "Products delivered"],
  ["3+", "Years of expertise"],
];

function Stats() {
  return (
    <dl className="stats shell" aria-label="SAP Engineering Works in numbers">
      {STATS.map(([value, label]) => (
        <div key={label} data-reveal>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ─── Services ──────────────────────────────────────────────────────── */
const SERVICES = [
  {
    icon: <Settings className="w-5 h-5 text-[#c49a28]" />,
    title: "IBR & Non-IBR Pipe Fittings",
    desc: "Precision-manufactured fittings certified to IBR and Non-IBR standards for high-pressure and general industrial piping systems.",
  },
  {
    icon: <Wrench className="w-5 h-5 text-[#c49a28]" />,
    title: "Steel Fabrication",
    desc: "Custom structural and heavy steel fabrication engineered to spec, built for strength, durability and long service life.",
  },
  {
    icon: <Flame className="w-5 h-5 text-[#c49a28]" />,
    title: "Fire Fighting Systems",
    desc: "Complete fire suppression piping networks — headers, sprinkler systems, and hose reel assemblies for industrial and commercial facilities.",
  },
  {
    icon: <Shuffle className="w-5 h-5 text-[#c49a28]" />,
    title: "Pipe Spooling",
    desc: "Pre-fabricated pipe spool assemblies manufactured off-site for faster installation, reduced downtime and precise dimensional accuracy.",
  },
];

function Services() {
  return (
    <section id="services" className="section section-paper">
      <div className="shell">
        <Eyebrow label="Our services" />
        <h2 data-reveal>Engineering capabilities</h2>
        <div className="service-grid">
          {SERVICES.map((service) => (
            <article className="service-card" key={service.title} data-reveal>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Products ──────────────────────────────────────────────────────── */
const PRODUCTS = [
  {
    name: "Industrial Flanges",
    desc: "Slip-on, weld-neck, blind and socket-weld flanges in carbon and stainless steel, machined to precise tolerances for leak-free connections.",
    img: "/product/product-1.webp",
    category: "Flanges",
  },
  {
    name: "Pipe Elbows",
    desc: "45 and 90 degree elbows in seamless and welded construction, available in short and long radius for smooth directional flow.",
    img: "/product/product-2.webp",
    category: "Buttweld",
  },
  {
    name: "Reducers",
    desc: "Concentric and eccentric reducers engineered for reliable transitions between pipe diameters under demanding conditions.",
    img: "/product/product-3.webp",
    category: "Buttweld",
  },
  {
    name: "Tees & Cross Fittings",
    desc: "Equal and reducing tees in carbon and alloy steel. Used in distribution headers, process piping, and fire suppression networks.",
    img: "/product/product-4.webp",
    category: "Buttweld",
  },
  {
    name: "Socketweld Fittings",
    desc: "Durable socketweld fittings designed for compact, leak-resistant piping systems in small-bore and high-pressure applications.",
    img: "/product/product-5.webp",
    category: "Socketweld",
  },
];

const PRODUCT_FILTERS = ["All products", "Flanges", "Buttweld", "Socketweld"];
const DOWNLOADS = [
  { title: "Product catalogue", description: "Specifications, dimensions, materials and standards", href: "/product-catalogue.pdf" },
  { title: "Company profile", description: "Registration and capabilities for procurement teams", href: "/company-profile.pdf" },
];

function Products() {
  const [filter, setFilter] = useState(PRODUCT_FILTERS[0]);
  const products = filter === PRODUCT_FILTERS[0] ? PRODUCTS : PRODUCTS.filter((product) => product.category === filter);

  return (
    <section id="products" className="section products-section">
      <div className="shell">
        <Eyebrow label="Product range" />
        <h2 data-reveal>Flanges and industrial fittings</h2>
        <p className="section-lead">Explore our flange, buttweld and socketweld ranges.</p>
        <div className="filters" role="group" aria-label="Filter products">
          {PRODUCT_FILTERS.map((category) => (
            <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {category}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{products.length} products shown</p>
        <div className="product-grid" data-reveal>
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className={`product-image${product.category === "Socketweld" ? " product-diagram" : ""}`}>
                <img src={product.img} alt={product.name} loading="lazy" />
              </div>
              <div className="product-copy">
                <h3>{product.name}</h3>
                <p>{product.desc}</p>
                <a href={`https://wa.me/${WA_NUM}?text=${encodeURIComponent(`Hi, I need a quote for ${product.name}.`)}`}
                  target="_blank" rel="noopener noreferrer" aria-label={`Request quote for ${product.name} on WhatsApp`}>
                  Request quote <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="downloads">
          {DOWNLOADS.map((file) => (
            <a key={file.href} href={file.href} download data-reveal>
              <FileText aria-hidden="true" />
              <span><strong>{file.title}</strong><small>{file.description}</small></span>
              <Download aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Gallery ───────────────────────────────────────────────────────── */
const GALLERY = [
  { url: "/gallery/gallery-1.jpeg", alt: "Pipe Installation for fabrication" },
  { url: "/gallery/gallery-2.jpeg", alt: "Pump house Installation" },
  { url: "/gallery/gallery-3.jpeg", alt: "Magnetic particle inspection" },
  { url: "/gallery/gallery-4.jpeg", alt: "Marking of Products" },
  { url: "/gallery/gallery-5.jpeg", alt: "Flange manufacturing" },
  { url: "/gallery/gallery-6.jpeg", alt: "Dimension inspection" },
];

type Photo = { url: string; alt: string };

function PhotoGallery({ photos, label, compact = false }: { photos: Photo[]; label: string; compact?: boolean }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const active = activeIndex === null ? null : photos[activeIndex];
  const step = (direction: number) => {
    setActiveIndex((index) => index === null ? null : (index + direction + photos.length) % photos.length);
  };

  return (
    <Dialog.Root open={active !== null} onOpenChange={(open) => { if (!open) setActiveIndex(null); }}>
      <div className={`photo-grid${compact ? " photo-grid-compact" : ""}`}>
        {photos.map((photo, index) => (
          <button key={photo.url} type="button" className="photo-tile" aria-haspopup="dialog" data-reveal
            onClick={(event) => {
              lastTrigger.current = event.currentTarget;
              setActiveIndex(index);
            }}>
            <img src={photo.url} alt="" loading="lazy" />
            <span>{photo.alt}<Expand aria-hidden="true" /></span>
          </button>
        ))}
      </div>
      <Dialog.Portal>
        <Dialog.Overlay className="photo-overlay" />
        <Dialog.Content className="photo-dialog" aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            lastTrigger.current?.focus();
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              step(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}>
          <Dialog.Title className="sr-only">{label}</Dialog.Title>
          <Dialog.Close className="photo-close" aria-label="Close photo"><X /></Dialog.Close>
          {active && <img src={active.url} alt={active.alt} className="photo-full" />}
          <div className="photo-controls">
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft /></button>
            <p role="status">{active?.alt} <span>· {(activeIndex ?? 0) + 1} / {photos.length}</span></p>
            <button type="button" aria-label="Next photo" onClick={() => step(1)}><ChevronRight /></button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="section gallery-section" aria-labelledby="gallery-heading">
      <div className="shell operations-showcase">
        <div className="operations-intro">
          <Eyebrow label="Gallery" />
          <h2 id="gallery-heading" data-reveal>Inside our operations</h2>
          <p className="section-lead">A closer look at installation, manufacturing and quality checks.</p>
        </div>
        <PhotoGallery photos={GALLERY} label="Operations gallery" />
      </div>
    </section>
  );
}

/* ─── Certifications ─────────────────────────────────────────────── */
const CERTIFICATIONS = [
  {
    title: "IBR Approval",
    detail: "Learn about IBR Approval Certificates. We ensure your boilers, steam pipelines, and pressure vessels fully comply with the Indian Boiler Regulations (IBR, 1923).",
    file: "/certificates/ibr-compliance.pdf",
  },
  {
    title: "PED certification",
    detail: "Pressure Equipment Directive certification for compliance with European safety standards",
    file: "/certificates/PED-Certification.pdf",
  },
    {
    title: "Quality Management System (QMS)",
    detail: "SAP Engineering works is proud to be ISO 9001 QMS certified. This certification proves our dedication to maintaining strict quality management processes, reducing operational risks, and consistently delivering products and services that meet or exceed customer and regulatory expectations",
    file: "/certificates/QMS-ISO 9001.pdf",
  },
    {
    title: "MSME Registration",
    detail: "Government-issued identification provided to Micro, Small, and Medium Enterprises in India",
    file: "/certificates/msme-registration.pdf",
  },
];

function Certifications() {
  return (
    <section id="certifications" className="section credentials-section">
      <div className="shell">
        <Eyebrow label="Certifications" />
        <h2 data-reveal>Certifications and quality standards</h2>
        <p className="section-lead mb-10">
          Our manufacturing practices are built around controlled quality, reliable documentation and consistent delivery performance.
        </p>

        <div className="credentials-grid">
          {CERTIFICATIONS.map((item) => (
            <article key={item.title} data-reveal className="p-7 border border-[#0d1a2e]/10 bg-white shadow-sm flex flex-col">
              <div className="w-12 h-12 flex items-center justify-center rounded-md mb-5" style={{ background: "rgba(196,154,40,0.14)" }}>
                <Award className="w-5 h-5 text-[#c49a28]" />
              </div>
              <h3 className="text-[#0d1a2e] font-black text-xl mb-3" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                {item.title}
              </h3>
              <p className="text-[#5a6476] text-sm leading-relaxed mb-6" style={{ fontFamily: "'Barlow', sans-serif" }}>
                {item.detail}
              </p>
              <a
                  href={item.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View certificate for ${item.title}`}
                  className="inline-flex items-center gap-2 mt-auto px-4 py-2.5 text-sm font-bold tracking-wide uppercase w-fit transition-all hover:bg-[#1c3057]"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", background: "#0d1a2e", color: "#fff", letterSpacing: "0.08em" }}
                >
                  <Download className="w-4 h-4" /> View Certificate
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ───────────────────────────────────────────────── */
const TESTIMONIALS = [
  {
    quote: "Their team delivered high-quality fittings on time and matched our project requirements precisely.",
    name: "Rahul.",
    role: "Project Engineer, Mass Enterprises",
  },
  {
    quote: "Professional communication, dependable fabrication quality, and a strong understanding of field requirements.",
    name: "Harsha Vardhan Varma.",
    role: "Procurement Head, The KCP Ltd, Heavy Engg. Unit",
  },
  {
    quote: "We value their responsiveness and the consistency they bring to every custom order.",
    name: "Naveen.",
    role: "Project Engineer, SS Infra",
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="section section-paper">
      <div className="shell">
        <Eyebrow label="Testimonials & Reviews" />
        <h2 data-reveal>What clients say about us</h2>
        <p className="section-lead mb-10">
          Feedback from customers who rely on our engineering support, fabrication quality and delivery commitment.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div key={item.name} data-reveal className="client-quote p-7 border border-[#0d1a2e]/10 bg-[#f9f9f6]">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={`${item.name}-${index}`} className="w-4 h-4 fill-[#c49a28] text-[#c49a28]" />
                ))}
              </div>
              <p className="text-[#5a6476] leading-relaxed mb-6" style={{ fontFamily: "'Barlow', sans-serif" }}>
                “{item.quote}”
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(196,154,40,0.16)" }}>
                  <BadgeCheck className="w-5 h-5 text-[#c49a28]" />
                </div>
                <div>
                  <div className="text-[#0d1a2e] font-black" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{item.name}</div>
                  <div className="text-[#5a6476] text-sm" style={{ fontFamily: "'Barlow', sans-serif" }}>{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-[#0d1a2e]/10 pt-10">
          <div className="flex items-end justify-between gap-6 mb-6">
            <div>
              <h3 className="text-[#0d1a2e] font-black text-2xl" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                Client Feedback & Experiences
              </h3>
              <p className="text-[#5a6476] mt-2" style={{ fontFamily: "'Barlow', sans-serif" }}>
                Supporting messages from clients who have worked with our team.
              </p>
            </div>
            <span className="sr-only">Open a message to enlarge it.</span>
          </div>
          <PhotoGallery photos={TESTIMONIALS_GALLERY} label="Client feedback gallery" compact />
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS_GALLERY = [
  { url: "/testimonials/testimonial-1.jpeg", alt: "Dehu Engineering" },
  { url: "/testimonials/testimonial-2.jpeg", alt: "Flash Point" },
  { url: "/testimonials/testimonial-3.jpg", alt: "Shamraj" },

];
/* ─── Contact ───────────────────────────────────────────────────────── */
function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _subject: `Website enquiry from ${form.name}` }),
      });
      if (!response.ok) throw new Error("Quote request failed");
      setForm({ name: "", phone: "", email: "", message: "" });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const whatsappMessage = form.message.trim()
    ? `Hi${form.name.trim() ? `, I am ${form.name.trim()}` : ""}. ${form.message}`
    : "Hi, I'd like to request a quote.";

  return (
    <section id="contact" className="section contact-section">
      <div className="shell">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left – info */}
          <div>
            <h2 data-reveal>Let’s build your next project</h2>
            <p className="section-lead mb-10">
              Reach out for quotes, custom engineering requirements or technical enquiries. Our team responds fast.
            </p>

            <div className="flex flex-col gap-6">
              <a href={`tel:${PHONE}`} className="flex items-center gap-4 group">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 rounded" style={{ background: "rgba(196,154,40,0.15)" }}>
                  <Phone className="w-4 h-4 text-[#c49a28]" />
                </div>
                <div>
                  <div className="text-white/70 text-[10px] tracking-widest uppercase mb-0.5" style={{ fontFamily: "'DM Mono', monospace" }}>Phone / WhatsApp</div>
                  <div className="text-white font-semibold group-hover:text-[#c49a28] transition-colors" style={{ fontFamily: "'Barlow', sans-serif" }}>
                    {PHONE}
                  </div>
                </div>
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 group">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 rounded" style={{ background: "rgba(196,154,40,0.15)" }}>
                  <Mail className="w-4 h-4 text-[#c49a28]" />
                </div>
                <div>
                  <div className="text-white/70 text-[10px] tracking-widest uppercase mb-0.5" style={{ fontFamily: "'DM Mono', monospace" }}>Email</div>
                  <div className="text-white font-semibold group-hover:text-[#c49a28] transition-colors break-all" style={{ fontFamily: "'Barlow', sans-serif" }}>{EMAIL}</div>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 rounded mt-0.5" style={{ background: "rgba(196,154,40,0.15)" }}>
                  <MapPin className="w-4 h-4 text-[#c49a28]" />
                </div>
                <div>
                  <div className="text-white/70 text-[10px] tracking-widest uppercase mb-0.5" style={{ fontFamily: "'DM Mono', monospace" }}>Address</div>
                  <div className="text-white/80 font-medium leading-relaxed" style={{ fontFamily: "'Barlow', sans-serif" }}>{ADDRESS}</div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                ["GST Number", "36BBBPP2303L1ZS"],
                ["IBR Licence Number", "TG/BM-06/2025"],
                ["Year Established", "2023"],
              ].map(([label, value]) => (
                <div key={label}>
                  <div className="text-white/70 text-[10px] tracking-widest uppercase mb-1" style={{ fontFamily: "'DM Mono', monospace" }}>{label}</div>
                  <div className="text-[#c49a28] text-xs tracking-wide" style={{ fontFamily: "'DM Mono', monospace" }}>{value}</div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="mt-10 h-52 overflow-hidden rounded-3xl">
              <iframe
                title="SAP Engineering Works"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.879140925306!2d78.5551497!3d17.3695477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb98cf6723cc6d%3A0x4614f46f28a5db6c!2sSai%20Sundaram%20Dham%2C%20Road%20No.%203%2C%20Alkapuri%20Colony%2C%20RK%20Puram%2C%20Snehapuri%20Colony%2C%20Kothapet%2C%20Hyderabad%2C%20Telangana%20500102!5e0!3m2!1sen!2sin!4v1784489902216!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(60%) contrast(1.1) invert(0.1)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right – form */}
          <div>
            <div className="quote-panel p-6 md:p-10" data-reveal>
              <h3 className="text-[#0d1a2e] font-black text-2xl mb-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                Request a Free Quote
              </h3>
              <p className="text-[#5a6476] text-sm mb-7" style={{ fontFamily: "'Barlow', sans-serif" }}>
                Send your requirements by email or continue in WhatsApp.
              </p>

              <form onSubmit={submit} className="flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full name"
                    aria-label="Full name"
                    name="name"
                    autoComplete="name"
                    disabled={status === "sending"}
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full border border-[#0d1a2e]/15 px-4 py-3 text-[#0d1a2e] placeholder-[#5a6476]/50 focus:outline-none focus:border-[#c49a28] transition-colors text-sm"
                    style={{ fontFamily: "'Barlow', sans-serif", background: "#f9f9f7" }}
                  />
                  <input
                    type="tel"
                    placeholder="Phone number"
                    aria-label="Phone number"
                    name="phone"
                    autoComplete="tel"
                    disabled={status === "sending"}
                    required
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full border border-[#0d1a2e]/15 px-4 py-3 text-[#0d1a2e] placeholder-[#5a6476]/50 focus:outline-none focus:border-[#c49a28] transition-colors text-sm"
                    style={{ fontFamily: "'Barlow', sans-serif", background: "#f9f9f7" }}
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email"
                    aria-label="Email address"
                    name="email"
                    autoComplete="email"
                    disabled={status === "sending"}
                  required
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  className="w-full border border-[#0d1a2e]/15 px-4 py-3 text-[#0d1a2e] placeholder-[#5a6476]/50 focus:outline-none focus:border-[#c49a28] transition-colors text-sm"
                  style={{ fontFamily: "'Barlow', sans-serif", background: "#f9f9f7" }}
                />
                <textarea
                  rows={4}
                  placeholder="Tell us about your requirement..."
                    aria-label="Project requirements"
                    name="message"
                    disabled={status === "sending"}
                  required
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  className="w-full border border-[#0d1a2e]/15 px-4 py-3 text-[#0d1a2e] placeholder-[#5a6476]/50 focus:outline-none focus:border-[#c49a28] transition-colors resize-none text-sm"
                  style={{ fontFamily: "'Barlow', sans-serif", background: "#f9f9f7" }}
                />
                <button className="action action-gold quote-submit" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send quote request"}
                </button>
                <a className="quote-whatsapp" href={`https://wa.me/${WA_NUM}?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" /> Continue in WhatsApp
                </a>
                <p className="quote-status" role="status">
                  {status === "sent" && "Your quote request was sent."}
                  {status === "error" && "Your request couldn’t be sent. Try again or continue in WhatsApp."}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background: "#07101e" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
          <div>
            <SapLogo />
            <p className="text-white/70 text-sm leading-relaxed mt-5 max-w-xs" style={{ fontFamily: "'Barlow', sans-serif" }}>
              Manufacturers of industrial pipe fittings, flanges, steel fabrication and custom engineering solutions. Engineered with precision, delivered across India.
            </p>
            <div className="mt-5">
              <span className="text-sm font-bold tracking-widest uppercase" style={{ fontFamily: "'DM Mono', monospace", color: "#c49a28" }}>
                Precision. Durability. Delivered.
              </span>
            </div>
          </div>
          <div>
            <h4 className="text-white font-black uppercase text-xs tracking-widest mb-5" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              {NAV.map((n) => (
                <a
                  key={n}
                  href={`#${n.toLowerCase()}`}
                  className="text-white/70 hover:text-[#c49a28] text-sm text-left transition-colors"
                  style={{ fontFamily: "'Barlow', sans-serif" }}
                >
                  {n}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-black uppercase text-xs tracking-widest mb-5" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Contact</h4>
            <div className="flex flex-col gap-2.5 text-sm text-white/70" style={{ fontFamily: "'Barlow', sans-serif" }}>
              <a href={`tel:${PHONE}`} className="hover:text-[#c49a28] transition-colors">{PHONE}</a>
              <a href={`mailto:${EMAIL}`} className="hover:text-[#c49a28] transition-colors break-all">{EMAIL}</a>
              <span className="leading-relaxed">Road No. 3, Alkapuri Colony,<br />Kothapet, Hyderabad,<br />Telangana – 500035</span>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-white/70 text-xs" style={{ fontFamily: "'DM Mono', monospace" }}>
            © {new Date().getFullYear()} SAP Engineering Works. All rights reserved.
          </span>
          <span className="text-white/70 text-xs" style={{ fontFamily: "'DM Mono', monospace" }}>
            Industrial Engineering Solutions
          </span>
        </div>
      </div>
    </footer>
  );
}

/* ─── Floating WhatsApp ─────────────────────────────────────────────── */
function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${WA_NUM}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 shadow-2xl hover:scale-110 transition-transform duration-200"
      style={{ background: "#25D366", borderRadius: "50%" }}
    >
      <MessageCircle className="w-7 h-7 text-white" />
    </a>
  );
}

/* ─── App ───────────────────────────────────────────────────────────── */
export default function App() {
  useEffect(() => {
    if (window.location.hash !== "#gallery" || window.scrollY > 0) return;

    // The gallery anchor is added when React mounts and can miss the browser's initial jump.
    document.getElementById("gallery")?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const siblingCounts = new Map<HTMLElement, number>();

      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting || !(target instanceof HTMLElement) || !target.parentElement) return;

        // Stagger items entering together, so rows cascade without delaying items on later scrolls.
        const group = target.parentElement;
        const position = siblingCounts.get(group) ?? 0;
        siblingCounts.set(group, position + 1);
        target.style.setProperty("--reveal-delay", `${Math.min(position, 3) * 65}ms`);
        target.classList.add("is-revealed");
        observer.unobserve(target);
      });
    }, { rootMargin: "0px 0px 12px 0px" });
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Services />
        <Products />
        <Gallery />
        <Certifications />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
