import { TrendingUp, Globe, DollarSign, BarChart2 } from "lucide-react";
import useCounter from "../hooks/useCounter";

function AboutCounter({ target, suffix, prefix, label, color }) {
  const { ref, count } = useCounter(target);
  return (
    <div ref={ref}>
      <div
        style={{
          fontFamily: "var(--fd)",
          fontSize: "1.8rem",
          color,
          lineHeight: 1,
        }}
      >
        {prefix}
        {count}
        {suffix}
      </div>
      <div
        style={{
          fontFamily: "var(--fh)",
          fontSize: ".72rem",
          color: "rgba(255,255,255,.38)",
          letterSpacing: "1px",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function BigCounter({ target, suffix, prefix }) {
  const { ref, count } = useCounter(target);
  return (
    <div ref={ref} className="about-big">
      {prefix}
      {count}
      {suffix}
    </div>
  );
}

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="row gy-5 align-items-center">
          {/* Visual Card */}
          <div className="col-lg-6" data-aos="fade-right">
            <div className="about-visual">
              <div>
                {[
                  {
                    icon: <TrendingUp size={16} />,
                    text: "Lorem Industry CAGR 9% through 2030",
                  },
                  {
                    icon: <Globe size={16} />,
                    text: "Asia-Pacific — 42–43% Global Share",
                  },
                  {
                    icon: <DollarSign size={16} />,
                    text: "Global Market: USD 94B (2024)",
                  },
                  {
                    icon: <BarChart2 size={16} />,
                    text: "CAGR 4% Global | 9% Lorem Ipsum through 2030",
                  },
                ].map((pill, i) => (
                  <div key={i} className="market-pill">
                    {pill.icon} {pill.text}
                  </div>
                ))}
              </div>

              <div>
                <div
                  style={{
                    fontFamily: "var(--fh)",
                    fontSize: "1rem",
                    color: "rgba(255,255,255,.42)",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    marginBottom: 5,
                  }}
                >
                  Market Outlook 2030
                </div>
                <BigCounter target={16} suffix="B" prefix="USD " />
                <div
                  style={{
                    fontFamily: "var(--fh)",
                    fontSize: ".85rem",
                    color: "rgba(255,255,255,.48)",
                    marginTop: 4,
                  }}
                >
                  Lorem Ipsum Market Projection
                </div>
                <div
                  style={{
                    marginTop: 14,
                    display: "flex",
                    gap: 22,
                    flexWrap: "wrap",
                  }}
                >
                  <AboutCounter
                    target={75}
                    suffix="%"
                    prefix=""
                    label="Lorem Segment"
                    color="var(--accent)"
                  />
                  <AboutCounter
                    target={25}
                    suffix="%"
                    prefix=""
                    label="Ipsum Sector"
                    color="var(--accent2)"
                  />
                  <AboutCounter
                    target={9}
                    suffix="%"
                    prefix=""
                    label="Dolor CAGR"
                    color="#a3e635"
                  />
                </div>
              </div>

              <div className="about-watermark">2026</div>
            </div>
          </div>

          {/* Text Content */}
          <div className="col-lg-6" data-aos="fade-left">
            <span className="sec-eyebrow">Overview</span>
            <h2 className="sec-title">
              About The Lorem <br></br>{" "}
              <span className="hl">Ipsum Convention 2026</span>
            </h2>
            <div className="divider" />
            <p className="sec-desc">
              <strong>Lorem Ipsum Convention 2026</strong> is a premier
              multi-day event focused on consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <p className="sec-desc mt-3">
              The Expo will serve as a dedicated platform to showcase the latest
              innovations, technologies, and sustainable solutions across key
              industry verticals. It aims to bring together industry leaders,
              manufacturers, suppliers, and end-users from diverse sectors —
              including automotive, manufacturing, infrastructure, and
              engineering — to explore opportunities, foster collaborations, and
              drive sustainable growth through the power of innovation.
            </p>
            <div className="d-flex gap-3 mt-4 flex-wrap">
              {[
                { n: "3", l: "Days" },
                { n: "170+", l: "Exhibitors" },
                { n: "40+", l: "Sessions" },
              ].map((s) => (
                <div
                  key={s.l}
                  style={{
                    textAlign: "center",
                    padding: "12px 20px",
                    background: "var(--off)",
                    borderRadius: 10,
                    backgroundColor: "rgba(255,255,255,.04)",
                    boxShadow: "0 0 10px rgba(0,0,0,.1)",
                    minWidth: 120,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--fd)",
                      fontSize: "2.2rem",
                      color: "var(--blue)",
                      lineHeight: 1,
                    }}
                  >
                    {s.n}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--fh)",
                      fontSize: ".8rem",
                      color: "var(--grey)",
                      textTransform: "uppercase",
                      letterSpacing: 1,
                    }}
                  >
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
