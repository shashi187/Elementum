"use client";

import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function Avatar({
  src,
  alt,
  size,
  style,
  delay = 0,
}: {
  src: string;
  alt: string;
  size: number;
  style?: React.CSSProperties;
  delay?: number;
}) {
  return (
    <div
      className="absolute rounded-full overflow-hidden border-4 border-white shadow-xl animate-float"
      style={{ width: size, height: size, animationDelay: `${delay}s`, ...style }}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
}

function ServiceRow({
  label,
  title,
  idx,
}: {
  label: string;
  title: string;
  idx: number;
}) {
  const { ref, visible } = useInView();
  return (
    <div
      ref={ref}
      className="group flex items-center gap-6 md:gap-10 py-6 border-b border-gray-200 cursor-pointer transition-colors duration-300 hover:bg-gray-50"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(-32px)",
        transition: `opacity 0.6s ease ${idx * 0.15}s, transform 0.6s ease ${idx * 0.15}s`,
      }}
    >
      <p className="w-28 md:w-40 shrink-0 text-xs text-gray-400 leading-snug">{label}</p>
      <h3 className="flex-1 text-xl md:text-2xl lg:text-3xl font-light text-gray-900 group-hover:text-pink-400 transition-colors duration-300">
        {title}
      </h3>
      <span className="text-gray-400 group-hover:text-pink-400 group-hover:translate-x-2 transition-all duration-300 text-xl select-none">
        →
      </span>
    </div>
  );
}

function Triangle({ small = false }: { small?: boolean }) {
  const base = small ? "border-l-[14px] border-r-[14px] border-b-[24px]" : "border-l-[28px] border-r-[28px] border-b-[48px]";
  return (
    <div
      className={`w-0 h-0 border-l-transparent border-r-transparent border-b-red-400 ${base}`}
    />
  );
}

function Squiggle({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 160 60" fill="none" className={className}>
      <path
        d={d}
        stroke="#f87171"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        className="animate-draw-line"
        style={{ strokeDasharray: 600, strokeDashoffset: 600 }}
      />
    </svg>
  );
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const heroSection = useInView(0.05);
  const sec2Section = useInView();
  const sec3Section = useInView();
  const offerSection = useInView();
  const testiSection = useInView();
  const newsSection = useInView();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["Home", "Studio", "Services", "Contact", "FAQs"];

  const avatars = [
    { src: "h1.png", size: 88, style: { bottom: "8%", left: "2%" }, delay: 0.0 },
    { src: "h2.png", size: 72, style: { bottom: "12%", left: "11%" }, delay: 0.5 },
    { src: "h3.png", size: 96, style: { bottom: "14%", left: "25%" }, delay: 1.0 },
    { src: "h4.png", size: 80, style: { bottom: "3%", right: "56%" }, delay: 1.5 },
    { src: "h5.png", size: 76, style: { bottom: "10%", left: "48%" }, delay: 0.8 },
    { src: "h6.png", size: 84, style: { bottom: "2%", left: "54%" }, delay: 1.2 },
    { src: "h7.png", size: 70, style: { bottom: "12%", right: "18%" }, delay: 0.3 },
    { src: "h8.png", size: 70, style: { bottom: "8%", right: "6%" }, delay: 0.3 },

  ];

  return (
    <>
      {/* ── NAVBAR ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${scrolled
            ? "bg-white/90 backdrop-blur-md shadow-[0_1px_20px_rgba(0,0,0,0.07)]"
            : "bg-white/70 backdrop-blur-sm"
          }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <span className="font-[Fraunces,serif] text-xl font-semibold tracking-tight text-gray-900">
            Elementum
          </span>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="relative text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200
                    after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:h-0.5
                    after:w-0 after:bg-pink-300 after:transition-all after:duration-300
                    hover:after:w-full"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.25 p-1"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5.5 h-0.5 bg-gray-900 transition-transform duration-300
                ${menuOpen ? "translate-y-1.75 rotate-45" : ""}`}
            />
            <span
              className={`block w-5.5 h-0.5 bg-gray-900 transition-opacity duration-300
                ${menuOpen ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`block w-5.5 h-0.5 bg-gray-900 transition-transform duration-300
                ${menuOpen ? "-translate-y-1.75 -rotate-45" : ""}`}
            />
          </button>
        </div>

        {/* Mobile dropdown */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-t border-gray-100
            ${menuOpen ? "max-h-72" : "max-h-0"}`}
        >
          <ul className="flex flex-col px-6 pb-4">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="block py-3 text-sm text-gray-700 border-b border-gray-50
                    hover:text-pink-500 transition-colors duration-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main>
        {/* ── HERO ── */}
        <section className="relative bg-white min-h-screen flex flex-col items-center justify-center pt-24 lg:pt-2 pb-16 px-6 overflow-hidden">
          {/* Blobs */}
          <div className="absolute top-[10%] right-[5%] w-72 h-72 rounded-full bg-pink-100 opacity-50 blur-[60px] pointer-events-none" />
          <div className="absolute bottom-[20%] left-0 w-56 h-56 rounded-full bg-yellow-100 opacity-40 blur-[60px] pointer-events-none" />

          {/* Squiggle */}
          <svg
            viewBox="0 0 60 120"
            fill="none"
            className="absolute left-0 top-1/3 w-14 h-28 hidden md:block"
          >
            <path
              d="M40 5 Q5 30 40 55 Q75 80 40 115"
              stroke="#f87171"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              className="animate-draw-line"
              style={{ strokeDasharray: 600, strokeDashoffset: 600 }}
            />
          </svg>

          {/* Heading */}
          <div
            ref={heroSection.ref}
            className="relative z-10 text-center max-w-3xl"
            style={{
              opacity: heroSection.visible ? 1 : 0,
              transform: heroSection.visible ? "translateY(0)" : "translateY(50px)",
              transition: "opacity 0.9s ease, transform 0.9s ease",
            }}
          >
            <h1 className="font-[Fraunces,serif] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-tight text-gray-900 mb-6">
              The{" "}
              <span className="underline decoration-yellow-300 decoration-[3px] underline-offset-[6px]">
                thinkers
              </span>{" "}
              and
              <br />
              doers were{" "}
              <span
                className="relative inline-block"
                style={{ background: "linear-gradient(120deg,#f9c0e0 0%,#f9c0e0 100%)", backgroundRepeat: "no-repeat", backgroundSize: "100% 38%", backgroundPosition: "0 90%" }}
              >
                changing
              </span>
              <br />
              the{" "}
              <span className="bg-green-100 rounded-full py-1 px-3">status</span> Quo with
            </h1>

            <p
              className="text-gray-500 text-sm md:text-base max-w-md mx-auto leading-relaxed"
              style={{
                opacity: heroSection.visible ? 1 : 0,
                transition: "opacity 0.9s ease 0.4s",
              }}
            >
              We are a team of strategists, designers communicators, researchers. Together,
              we believe that progress only happens when you refuse to play things safe.
            </p>
          </div>

          {/* Desktop floating avatars */}
          <div
            className="hidden md:block absolute inset-x-0 top-20 bottom-0"
            style={{ maxWidth: 1100, left: "50%", transform: "translateX(-50%)", position: "absolute" }}
          >
            {avatars.map((a, i) => (
              <Avatar key={i} {...a} alt={`Team member ${i + 1}`} />
            ))}
          </div>

          {/* Mobile avatar row */}
          <div className="md:hidden flex justify-center flex-wrap gap-3 mt-10">
            {avatars.slice(0, 5).map((a, i) => (
              <img
                key={i}
                src={a.src}
                alt={`Team ${i}`}
                className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md animate-float"
                style={{ animationDelay: `${i * 0.4}s` }}
              />
            ))}
          </div>
        </section>

        {/* ── TOMORROW ── */}
        <section className="relative bg-white max-w-6xl mx-auto px-6 py-20 md:py-28 lg:py-32 overflow-hidden">
          {/* Pink glow */}
          <div className="absolute top-[10%] right-[40%] w-64 h-64 rounded-full bg-pink-200 opacity-60 blur-[60px] pointer-events-none" />

          <div
            ref={sec2Section.ref}
            className="grid md:grid-cols-2 gap-12 md:gap-16 items-center"
          >
            {/* Left */}
            <div
              style={{
                opacity: sec2Section.visible ? 1 : 0,
                transform: sec2Section.visible ? "translateX(0)" : "translateX(-40px)",
                transition: "opacity 0.8s ease, transform 0.8s ease",
              }}
            >
              <h2 className="font-[Fraunces,serif] text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-5 leading-tight">
                <span className="underline decoration-wavy decoration-orange-400 underline-offset-10">
                  Tomorrow
                </span>{" "}
                should
                <br />
                be better than 
                <span className="bg-[#D7EEDD] rounded-full py-1 px-3">today</span>
              </h2>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-6 max-w-sm">
                We are a team of strategists, designers communicators, researchers. Together, we
                believe that progress only happens when you refuse to play things safe.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900
                  hover:gap-3 transition-all duration-200"
              >
                Read more <span>→</span>
              </a>
            </div>

            {/* Right: circular image + decorations */}
            <div
              className="relative flex justify-center"
              style={{
                opacity: sec2Section.visible ? 1 : 0,
                transform: sec2Section.visible ? "translateX(0)" : "translateX(40px)",
                transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
              }}
            >
              <div className="absolute -top-6 right-8 z-10 w-0 h-0 border-l-28 border-r-28 border-b-48 border-l-transparent border-r-transparent border-b-red-400" />
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl z-10">
                <img
                  src="tm1.png"
                  alt="Team meeting"
                  className="w-full h-full object-cover"
                />
              </div>
              <Squiggle
                d="M5 40 Q40 5 80 40 Q120 75 155 40"
                className="absolute -bottom-10 -left-8 w-32 h-16 hidden md:block"
              />
            </div>
          </div>
        </section>

        {/* ── HELP YOU PROGRESS ── */}
        <section className="relative bg-white max-w-6xl mx-auto px-6 py-10 md:py-20 overflow-hidden">
          <div
            ref={sec3Section.ref}
            className="grid md:grid-cols-2 gap-12 md:gap-16 items-center"
          >
            {/* Left: image + triangles */}
            <div
              className="relative flex justify-center order-2 md:order-1"
              style={{
                opacity: sec3Section.visible ? 1 : 0,
                transform: sec3Section.visible ? "translateX(0)" : "translateX(-40px)",
                transition: "opacity 0.8s ease, transform 0.8s ease",
              }}
            >
              <div className="absolute bottom-4 left-0 z-10 w-0 h-0 border-l-28 border-r-28 border-b-48 border-l-transparent border-r-transparent border-b-red-300" />
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl z-10">
                <img
                  src="tm2.png"
                  alt="Team collaborating"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 right-12 z-10 w-0 h-0 border-l-16 border-r-16 border-b-28 border-l-transparent border-r-transparent border-b-red-400" />
            </div>

            {/* Right */}
            <div
              className="order-1 md:order-2"
              style={{
                opacity: sec3Section.visible ? 1 : 0,
                transform: sec3Section.visible ? "translateX(0)" : "translateX(40px)",
                transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
              }}
            >
              <h2 className="font-[Fraunces,serif] text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-5 leading-tight">
                <span className="bg-[#D7EEDD] rounded-full py-1 px-3">See</span>
                how we can
                <br />
                help you progress
              </h2>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-6 max-w-sm">
                We add a layer of fearless insights and action that allows change makers to
                accelerate their progress in areas such as brand, design digital, comms and social
                research.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-gray-900
                  hover:gap-4 transition-all duration-200"
              >
                Read more <span className="block h-px w-8 bg-gray-400" />
              </a>
            </div>
          </div>
        </section>

        {/* ── WHAT WE OFFER ── */}
        <section className="relative bg-white max-w-6xl mx-auto px-6 py-20 md:py-28 overflow-hidden">
          {/* Squiggle decoration */}
          <Squiggle
            d="M5 30 Q40 5 80 30 Q120 55 155 30"
            className="absolute top-8 right-0 w-40 h-16 hidden md:block"
          />

          <div
            ref={offerSection.ref}
            style={{
              opacity: offerSection.visible ? 1 : 0,
              transform: offerSection.visible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
          >
            <h2 className="font-[Fraunces,serif] text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-12 leading-tight">
              What we{" "}
              <span className="bg-[#D7EEDD] rounded-full py-1 px-3">can</span>
              <br />
              <span className="underline decoration-yellow-300 decoration-[3px] underline-offset-[6px]">
                offer
              </span>{" "}
              you!
            </h2>
          </div>

          <div>
            <ServiceRow idx={0} label="Office of multiple interest content" title="Collaborative & partnership" />
            <ServiceRow idx={1} label="The hanger US Air force digital experimental" title="We talk about our weight" />
            <ServiceRow idx={2} label="Delta faucet content, social, digital" title="Piloting digital confidence" />
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="relative bg-white max-w-6xl mx-auto px-6 py-20 md:py-28">
          <div
            ref={testiSection.ref}
            className="grid md:grid-cols-3 gap-10 items-center"
          >
            {/* Left avatars */}
            <div
              className="flex flex-col gap-4 items-center md:items-start"
              style={{
                opacity: testiSection.visible ? 1 : 0,
                transform: testiSection.visible ? "translateX(0)" : "translateX(-30px)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
              }}
            >
              {[
                "c1.png",
                "c2.png",
                "c3.png",
                "c4.png",
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Customer ${i + 1}`}
                  className="w-14 h-14 rounded-full object-cover shadow-md border-2 border-white"
                  style={{ marginLeft: i * 8 }}
                />
              ))}
            </div>

            {/* Centre: quote */}
            <div
              className="text-center"
              style={{
                opacity: testiSection.visible ? 1 : 0,
                transition: "opacity 0.7s ease 0.2s",
              }}
            >
              <h2 className="font-[Fraunces,serif] text-2xl md:text-3xl font-light text-gray-900 mb-6 leading-snug">
                What our customer
                <br />
                says{" "}
                <span className="underline decoration-yellow-300 decoration-[3px] underline-offset-[5px]">
                  About Us
                </span>
              </h2>
              <div className="relative bg-gray-50 rounded-2xl p-6 shadow-sm">
                <span className="absolute -top-3 left-4 text-5xl leading-none text-gray-200 font-serif select-none">
                  "
                </span>
                <p className="text-gray-600 text-sm leading-relaxed relative z-10">
                  Elementum delivered the site with inthe timeline as they requested. Inthe end,
                  the client found a 50% increase in traffic with in days since its launch. They
                  also had an impressive ability to use technologies that the company hasn't used,
                  which have also proved to be easy to use and reliable.
                </p>
                <span className="absolute -bottom-5 right-4 text-5xl leading-none text-gray-200 font-serif select-none">
                  "
                </span>
              </div>
            </div>

            {/* Right avatars */}
            <div
              className="flex flex-col gap-4 items-center md:items-end"
              style={{
                opacity: testiSection.visible ? 1 : 0,
                transform: testiSection.visible ? "translateX(0)" : "translateX(30px)",
                transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
              }}
            >
              {[
                "c5.png",
                "c6.png",
                "c7.png",
                "c8.png",
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Customer ${i + 4}`}
                  className="w-16 h-16 rounded-full object-cover shadow-md border-2 border-white"
                />
              ))}
            </div>
          </div>
        </section>

        {/* ── NEWSLETTER ── */}
        <section ref={newsSection.ref} className="relative overflow-hidden bg-[#cfe8d5]">
          {/* Purple organic shape */}
          <div
            className="absolute right-24 top-48 w-16 h-20 bg-violet-500 hidden md:block animate-spin-slow"
            style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
          />

          <div
            className="max-w-2xl mx-auto px-6 py-20 md:py-28 text-center"
            style={{
              opacity: newsSection.visible ? 1 : 0,
              transform: newsSection.visible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            {/* Squiggle */}
            <svg viewBox="0 0 100 30" fill="none" className="mx-auto mb-4 w-24 h-8">
              <path
                d="M5 15 Q25 2 50 15 Q75 28 95 15"
                stroke="#4ade80"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                className="animate-draw-line"
                style={{ strokeDasharray: 600, strokeDashoffset: 600 }}
              />
            </svg>

            <h2 className="font-[Fraunces,serif] text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-4 leading-tight">
              Subscribe to
              <br />
              our newsletter
            </h2>
            <p className="text-gray-600 text-sm mb-10">
              To make your stay special and even more memorable
            </p>
            <button className="bg-gray-900 text-white text-sm font-medium rounded-full px-8 py-3 transition-all duration-200 hover:bg-gray-700 hover:-translate-y-0.5">
              Subscribe Now
            </button>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="bg-[#cfe8d5] border-t border-black pt-14 pb-8 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
              {/* Company */}
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-4">Company</h4>
                <ul className="space-y-2">
                  {["Home", "Studio", "Service", "Blog"].map((l) => (
                    <li key={l}>
                      <a href="#" className="text-gray-500 text-sm hover:text-gray-900 transition-colors duration-200">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Terms */}
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-4">Terms & Policies</h4>
                <ul className="space-y-2">
                  {["Privacy Policy", "Terms & Conditions", "Licens", "Accessibility"].map((l) => (
                    <li key={l}>
                      <a href="#" className="text-gray-500 text-sm hover:text-gray-900 transition-colors duration-200">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social */}
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-4">Follow Us</h4>
                <ul className="space-y-2">
                  {["Instagram", "LinkedIn", "YouTube", "Twitter"].map((l) => (
                    <li key={l}>
                      <a href="#" className="text-gray-500 text-sm hover:text-gray-900 transition-colors duration-200">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-4">Contact</h4>
                <address className="not-italic text-gray-500 text-sm space-y-2">
                  <p>1459a Fluor on, STE<br />20 Chicago, IL 63867</p>
                  <p>(123) 456-7890</p>
                  <p>info@elementum.com</p>
                </address>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6 text-center">
              <p className="text-gray-400 text-xs">©2023 Elementum. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
