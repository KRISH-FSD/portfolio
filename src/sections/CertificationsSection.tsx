import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, Award, ExternalLink } from "lucide-react";
import HeadingReveal from "@/components/HeadingReveal";

gsap.registerPlugin(ScrollTrigger);

const certificates = [
  {
    id: 1,
    name: "Python for Data Science (Silver · 77%)",
    issuer: "NPTEL — IIT Madras",
    date: "2024",
    image: "",
    color: "#FF6B00",
    description:
      "Earned the NPTEL Silver Badge with a 77% score from IIT Madras, covering Python data structures, Pandas, NumPy, statistical modeling, and machine learning foundations.",
  },
  {
    id: 2,
    name: "SASTRA TECH FEST — 1st Prize (Agro IQ AI)",
    issuer: "SASTRA University",
    date: "2025",
    image: "",
    color: "#F59E0B",
    description:
      "Won 1st Prize at SASTRA TECH FEST 2025 for Agro IQ AI, an intelligent agricultural analytics and computer vision application.",
  },
  {
    id: 3,
    name: "Python Programming Workshop (Mechanica 2024)",
    issuer: "IIT Madras",
    date: "2024",
    image: "",
    color: "#4285F4",
    description:
      "Completed hands-on Python programming and problem-solving workshop during Mechanica 2024 at IIT Madras.",
  },
  {
    id: 4,
    name: "OCTS Hackathon — 1st Runner-Up (Botzy AI)",
    issuer: "OCTS Hackathon",
    date: "2025",
    image: "/certificates/OCTS-Hackathon.png",
    color: "#D94436",
    description:
      "Recognized as 1st Runner-Up (Most Impactful Solution) for building Botzy AI, a real-time AI business research agent aggregating data across 17+ sources.",
  },
  {
    id: 5,
    name: "Web Development Internship",
    issuer: "Learn Flu EdTech",
    date: "Jun – Aug 2024",
    image: "/certificates/intern-liveproject.png",
    color: "#38BDF8",
    description:
      "Contributed to a live web development project at Learn Flu EdTech involving frontend implementation and backend integration.",
  },
  {
    id: 6,
    name: "Java (Basic) Certificate",
    issuer: "HackerRank",
    date: "2024",
    image: "/certificates/java-krish-hackerrank.pdf",
    color: "#2EC866",
    description:
      "Passed the HackerRank Java (Basic) skill certification test covering OOP, data structures, and core problem solving.",
  },
];

/* ── Lightweight card for the marquee (NO iframe) ───────────────── */
const MarqueeCard: React.FC<{
  cert: typeof certificates[0];
  onClick: () => void;
}> = ({ cert, onClick }) => (
  <div
    onClick={onClick}
    className="group relative flex-shrink-0 cursor-pointer"
    style={{ width: "clamp(280px,26vw,400px)" }}
  >
    <div
      className="relative overflow-hidden rounded-2xl border border-white/8 bg-[#0f0f0f] transition-all duration-500 hover:border-white/20"
      style={{
        boxShadow: `0 0 0 0 ${cert.color}00`,
        transition: "box-shadow .4s ease, border-color .4s ease",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 40px ${cert.color}22`;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 0 ${cert.color}00`;
      }}
    >
      {/* top color bar */}
      <div style={{ height: 3, background: cert.color, opacity: 0.7 }} />

      {/* card body */}
      <div className="p-7">
        {/* icon row */}
        <div className="flex items-center justify-between mb-5">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: `${cert.color}18` }}
          >
            <Award size={18} style={{ color: cert.color }} />
          </div>
          <span
            className="font-mono text-[10px] tracking-widest"
            style={{ color: cert.color }}
          >
            {cert.date}
          </span>
        </div>

        {/* name */}
        <h3 className="font-playfair text-white text-lg leading-snug mb-1">
          {cert.name}
        </h3>

        {/* issuer */}
        <p className="font-inter text-[11px] uppercase tracking-[0.2em] text-white/35 mb-5">
          {cert.issuer}
        </p>

        {/* divider */}
        <div className="h-px bg-white/6 mb-4" />

        {/* view cta */}
        <div className="flex items-center gap-1.5 text-white/30 group-hover:text-white/60 transition-colors duration-300">
          <ExternalLink size={11} />
          <span className="font-inter text-[10px] uppercase tracking-widest">
            View certificate
          </span>
        </div>
      </div>
    </div>
  </div>
);

const MARQUEE_CSS = `
@keyframes scrollLeft {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@keyframes scrollRight {
  from { transform: translateX(-50%); }
  to   { transform: translateX(0); }
}
.cert-row-left  { animation: scrollLeft  28s linear infinite; will-change: transform; }
.cert-row-right { animation: scrollRight 34s linear infinite; will-change: transform; }
`;

type Cert = typeof certificates[0];

const CertificationsSection: React.FC = () => {
  const sectionRef  = useRef<HTMLElement>(null);
  const headerRef   = useRef<HTMLDivElement>(null);
  const marqueeRef  = useRef<HTMLDivElement>(null);
  const [selectedCert, setSelectedCert] = useState<Cert | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [headerRef.current, marqueeRef.current],
        { opacity: 0, y: 36 },
        {
          opacity: 1, y: 0,
          duration: 0.9,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedCert ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedCert]);

  /* Render the actual cert media — only used inside the modal */
  const renderModalMedia = (cert: Cert) => {
    const isPdf = cert.image.toLowerCase().endsWith(".pdf");
    if (!cert.image) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-[#0A0A0A]">
          <Award size={64} style={{ color: cert.color, opacity: 0.3 }} />
        </div>
      );
    }
    if (isPdf) {
      return (
        <iframe
          src={`${cert.image}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
          className="w-full h-full border-none"
          title="Certificate Preview"
          loading="lazy"
        />
      );
    }
    return (
      <img
        src={cert.image}
        alt={cert.name}
        loading="lazy"
        className="w-full h-full object-contain bg-[#0A0A0A] p-4"
      />
    );
  };

  /* Two rows: row A = certs 0-3, row B = certs reversed */
  const rowA = [...certificates, ...certificates];
  const rowB = [...[...certificates].reverse(), ...[...certificates].reverse()];

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-[#060606] overflow-hidden"
    >
      <style>{MARQUEE_CSS}</style>

      {/* ── Header ── */}
      <div ref={headerRef} className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 mb-16 opacity-0">
        <h2
          className="font-playfair uppercase text-white mb-4"
          style={{ fontSize: "clamp(48px,8vw,120px)", letterSpacing: "0.02em", lineHeight: 1.0 }}
        >
          <HeadingReveal text="Certifications" cursiveLastWord />
        </h2>
        <span className="font-inter text-xs md:text-sm uppercase tracking-[0.2em] text-white/40">
          Continuous Learning &amp; Validation
        </span>
      </div>

      {/* ── Marquee area ── */}
      <div ref={marqueeRef} className="relative w-full overflow-hidden opacity-0 flex flex-col gap-6 py-4">

        {/* edge fades */}
        <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#060606] to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-[#060606] to-transparent z-20 pointer-events-none" />

        {/* Row 1 → left */}
        <div className="overflow-hidden">
          <div className="cert-row-left flex gap-5 w-max">
            {rowA.map((cert, i) => (
              <MarqueeCard key={`a-${cert.id}-${i}`} cert={cert} onClick={() => setSelectedCert(cert)} />
            ))}
          </div>
        </div>

        {/* Row 2 → right */}
        <div className="overflow-hidden">
          <div className="cert-row-right flex gap-5 w-max">
            {rowB.map((cert, i) => (
              <MarqueeCard key={`b-${cert.id}-${i}`} cert={cert} onClick={() => setSelectedCert(cert)} />
            ))}
          </div>
        </div>
      </div>

      {/* ── Modal ── */}
      {selectedCert && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl">
          <div className="absolute inset-0" onClick={() => setSelectedCert(null)} />

          <button
            onClick={() => setSelectedCert(null)}
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white/60 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-3 rounded-full z-50"
          >
            <X size={22} />
          </button>

          <div className="relative z-10 flex flex-col md:flex-row w-full max-w-[1100px] bg-[#0A0A0A] border border-white/10 rounded-[28px] overflow-hidden shadow-2xl md:max-h-[85vh]">
            {/* preview */}
            <div className="w-full md:w-3/5 aspect-[1.41] md:aspect-auto md:min-h-[500px] bg-white relative border-b md:border-b-0 md:border-r border-white/10 flex items-center justify-center">
              {renderModalMedia(selectedCert)}
            </div>

            {/* info */}
            <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col justify-center overflow-y-auto">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center mb-6"
                style={{ background: `${selectedCert.color}20` }}
              >
                <Award size={16} style={{ color: selectedCert.color }} />
              </div>
              <span className="font-mono text-sm tracking-widest mb-3" style={{ color: selectedCert.color }}>
                {selectedCert.date}
              </span>
              <h3 className="text-white font-playfair text-2xl md:text-3xl leading-tight mb-2">
                {selectedCert.name}
              </h3>
              <h4 className="text-white/40 font-inter text-xs uppercase tracking-widest mb-8">
                {selectedCert.issuer}
              </h4>
              <div className="h-px bg-white/8 mb-8" />
              <p className="text-white/65 font-inter leading-relaxed text-sm">
                {selectedCert.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CertificationsSection;
