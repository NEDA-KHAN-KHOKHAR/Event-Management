import { MapPin, Calendar, Users, ChevronDown } from "lucide-react";
import useCounter from "../hooks/useCounter";

function StatBox({ target, suffix, label }) {
  const { ref, count } = useCounter(target);
  return (
    <div ref={ref} className="hsc-item">
      <span className="hsc-num">
        {count}
        {suffix}
      </span>
      <span className="hsc-label">{label}</span>
    </div>
  );
}

const STATS = [
  { target: 170, suffix: "+", label: "Exhibitors" },
  { target: 8000, suffix: "+", label: "Visitors" },
  { target: 3, suffix: "", label: "Days" },
  { target: 40, suffix: "+", label: "Speakers" },
];

export default function Hero() {
  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="hero">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="hero-content">
        <div className="container">
          <div className="row align-items-center">
            {/* Main Content */}
            <div className="col-lg-8" data-aos="fade-right">
              <div className="hero-eyebrow">
                <span className="dot" />
                Lorem Ipsum Convention 2026
              </div>
              <h1 className="hero-title">
                <span className="">LOREM </span>
                <span className="accent"> IPSUM</span>
                <span className="d-block">CONVENTION</span>
              </h1>
              <p className="hero-sub">
                Dolor sit amet consectetur adipiscing elit. Sed do eiusmod
                tempor incididunt ut labore et dolore magna aliqua — bringing
                together industry leaders, innovators, and visionaries.
              </p>
              <div className="hero-meta">
                <span className="hero-meta-item">
                  <Calendar size={18} className="hero-meta-icon" />
                  19–21 November 2026
                </span>
                <span className="hero-meta-item">
                  <MapPin size={18} className="hero-meta-icon" />
                  Lorem Exhibition Centre, Ipsum City
                </span>
                <span className="hero-meta-item">
                  <Users size={18} className="hero-meta-icon" />
                  8000+ Attendees Expected
                </span>
              </div>
              <div className="d-flex flex-wrap gap-3">
                <button
                  className="btn-cta"
                  onClick={() => handleScroll("#agenda")}
                >
                  Explore Schedule
                </button>
                <button
                  className="btn-cta-outline"
                  onClick={() => handleScroll("#contact")}
                >
                  Register Now
                </button>
              </div>
            </div>

            <div className="col-lg-4" data-aos="fade-left" data-aos-delay="100">
              <div className="hero-sidebar">
                <div
                  style={{
                    fontFamily: "var(--fh)",
                    fontWeight: 700,
                    fontSize: ".72rem",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,.4)",
                    marginBottom: "16px",
                  }}
                >
                  Event At A Glance
                </div>
                <div className="row">
                  {" "}
                  {STATS.map((s) => (
                    <div className="col-6">
                      <StatBox key={s.label} {...s} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-ind">
        <span>Scroll</span>
        <ChevronDown size={20} />
      </div>
    </section>
  );
}
