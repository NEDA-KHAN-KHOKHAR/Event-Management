const HIGHLIGHTS = [
  {
    icon: "bi-shop",
    num: "3",
    label: "Day Mega Trade Fair",
    bg: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
  },
  {
    icon: "bi-building",
    num: "170+",
    label: "Domestic & International Exhibitors",
    bg: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  },
  {
    icon: "bi-grid-3x3-gap",
    num: "40K+",
    label: "Sq.Ft Exhibition Space",
    bg: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80",
  },
  {
    icon: "bi-people-fill",
    num: "8000+",
    label: "Business Visitors Expected",
    bg: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
  },
  {
    icon: "bi-mic-fill",
    num: "30+",
    label: "Conference Speakers",
    bg: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80",
  },
  {
    icon: "bi-trophy-fill",
    num: "300+",
    label: "Conference Delegates",
    bg: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600&q=80",
  },
  {
    icon: "bi-globe2",
    num: "500+",
    label: "Business Meetings",
    bg: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80",
  },
  {
    icon: "bi-globe2",
    num: "20+",
    label: "Countries Represented",
    bg: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=600&q=80",
  },
];

const COUNTER_STATS = [
  { num: "170+", label: "Exhibitors" },
  { num: "8000+", label: "Business Visitors" },
  { num: "40K+", label: "Sq.Ft Exhibition Space" },
  { num: "3", label: "Mega Trade Fair Days" },
];

function parseCounterTarget(raw) {
  const str = String(raw).trim();
  const hasPlus = str.includes("+");
  const clean = str.replace(/\+/g, "");

  if (/k$/i.test(clean)) {
    const base = Number(clean.replace(/k$/i, ""));
    return { base, multiplier: 1000, hasPlus };
  }

  return { base: Number(clean), multiplier: 1, hasPlus };
}

function formatCounterValue(value, template) {
  const t = String(template).trim();
  const hasPlus = t.includes("+");
  const noNewlines = t.replace(/\s+/g, "");

  const isK = /k\+?$/i.test(noNewlines);
  if (isK) {
    const rounded = Math.round(value / 1000);
    return `${rounded}K${hasPlus ? "+" : ""}`;
  }

  const rounded = Math.round(value);
  return `${rounded}${hasPlus ? "+" : ""}`;
}

import React from "react";
import { useInView } from "../utils/useInView";
import { countUp } from "../utils/countUp";

function AnimatedCounter({ template, ariaLabel }) {
  const { ref, inView } = useInView({ threshold: 0.35 });
  const [display, setDisplay] = React.useState(template);

  React.useEffect(() => {
    if (!inView) return;

    const target = parseCounterTarget(template);
    const to = target.base * target.multiplier;

    countUp({
      from: 0,
      to,
      duration: 900,
      onUpdate: (v) => setDisplay(formatCounterValue(v, template)),
    });
  }, [inView, template, countUp]);

  return (
    <div ref={ref} aria-label={ariaLabel}>
      {display}
    </div>
  );
}

export default function Highlights() {
  return (
    <>
      <section
        id="highlights"
        data-aos="fade-up"
        data-aos-delay="120"
        style={{
          padding: "100px 0",
          background: "linear-gradient(135deg,#0a1628,#0d2b5e)",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-12">
              {" "}
              <div style={{ textAlign: "center", marginBottom: 56 }}>
                <span
                  style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700,
                    fontSize: "1rem",
                    letterSpacing: 3,
                    textTransform: "uppercase",
                    color: "#f97316",
                    marginBottom: 8,
                    display: "block",
                  }}
                >
                  What To Expect
                </span>
                <h2
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "clamp(2rem,3.5vw,3.2rem)",
                    color: "#fff",
                    marginBottom: 16,
                  }}
                >
                  Show{" "}
                  <span
                    style={{
                      background: "linear-gradient(90deg,#f97316,#f59e0b)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Highlights
                  </span>
                </h2>
                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: "1.2rem",
                    color: "rgba(255,255,255,.6)",
                    margin: "0 auto",
                    lineHeight: 1.8,
                  }}
                >
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. CII
                  Lorem Convention 2026 will feature over 170+ domestic and
                  international exhibitors, more than 8,000+ focused business
                  visitors, and 300+ conference delegates spread across 40,000+
                  sq ft of exhibition space.
                </p>
              </div>
            </div>
          </div>

          <div className="row g-4">
            {HIGHLIGHTS.map((h) => (
              <div key={h.label} className="col-12 col-sm-6 col-lg-3">
                <div
                  style={{
                    borderRadius: 14,
                    overflow: "hidden",
                    position: "relative",
                    minHeight: 210,
                    border: "1px solid rgba(255,255,255,.1)",
                    cursor: "default",
                    transition: "transform .3s, box-shadow .3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow =
                      "0 22px 55px rgba(0,0,0,.45)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundImage: `url(${h.bg})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(7,21,36,.95) 0%, rgba(7,21,36,.5) 50%, rgba(7,21,36,.3) 100%)",
                    }}
                  />
                  <div
                    style={{
                      position: "relative",
                      zIndex: 2,
                      padding: "24px 16px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      height: "100%",
                      minHeight: 210,
                    }}
                  >
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        background: "rgba(37,99,235,.25)",
                        border: "1px solid rgba(37,99,235,.5)",
                        borderRadius: 12,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 12,
                        fontSize: "1.35rem",
                        color: "#60a5fa",
                      }}
                    >
                      <i className={`bi ${h.icon}`} />
                    </div>
                    <div
                      style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: "2.4rem",
                        color: "#fff",
                        lineHeight: 1,
                      }}
                    >
                      <AnimatedCounter template={h.num} ariaLabel={h.label} />
                    </div>
                    <div
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "rgba(255,255,255,.75)",
                        letterSpacing: 1,
                        textTransform: "uppercase",
                        marginTop: 5,
                        textAlign: "center",
                      }}
                    >
                      {h.label}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
