import {
  MapPin,
  Calendar,
  Clock,
  Phone,
  Mail,
  ExternalLink,
} from "lucide-react";

const VENUE_INFO = [
  {
    icon: <MapPin size={20} />,
    title: "Venue Address",
    detail:
      "Lorem Ipsum Exhibition Centre, Dolor Sit Amet Road, Consectetur City – 411019",
  },
  {
    icon: <Calendar size={20} />,
    title: "Event Dates",
    detail: "19 November 2026 (Wednesday) — 21 November 2026 (Friday)",
  },
  {
    icon: <Clock size={20} />,
    title: "Timings",
    detail: "10:00 AM – 06:00 PM (All Three Days)",
  },
  {
    icon: <Phone size={20} />,
    title: "Contact",
    detail: "+91 99999 00000  |  +91 88888 11111",
  },
  {
    icon: <Mail size={20} />,
    title: "Email",
    detail: "info@conventionx2026.com",
  },
];

export default function Venue() {
  return (
    <section id="venue">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="sec-eyebrow">Location</span>
          <h2 className="sec-title">
            Venue & <span className="hl">Event Information</span>
          </h2>
          <p className="sec-desc mx-auto mt-2">
            Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
            eiusmod tempor.
          </p>
        </div>

        <div className="row gy-5 align-items-start">
          {/* Map placeholder */}
          <div className="col-lg-6" data-aos="fade-right">
            <div className="venue-map">
              <div style={{ textAlign: "center" }}>
                <MapPin
                  size={48}
                  style={{ color: "var(--blue)", marginBottom: 12 }}
                />
                <div
                  style={{
                    fontFamily: "var(--fh)",
                    fontSize: "1.1rem",
                    color: "var(--navy)",
                    fontWeight: 700,
                  }}
                >
                  Lorem Ipsum Exhibition Centre
                </div>
                <div
                  style={{
                    fontSize: "1rem",
                    color: "var(--grey-d)",
                    marginTop: 6,
                  }}
                >
                  Consectetur City, Lorem State
                </div>
                <a
                  href="#"
                  className="btn-cta mt-4"
                  style={{ display: "inline-flex" }}
                  onClick={(e) => e.preventDefault()}
                >
                  <ExternalLink size={16} /> View on Map
                </a>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="col-lg-6" data-aos="fade-left">
            {VENUE_INFO.map((v, i) => (
              <div
                key={i}
                className="venue-info-card"
                data-aos="fade-left"
                data-aos-delay={i * 60}
              >
                <span className="venue-icon">{v.icon}</span>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--fh)",
                      fontWeight: 700,
                      fontSize: "1rem",
                      color: "var(--navy)",
                      marginBottom: 4,
                    }}
                  >
                    {v.title}
                  </div>
                  <div
                    style={{
                      fontSize: "1rem",
                      color: "var(--grey-d)",
                      lineHeight: 1.7,
                    }}
                  >
                    {v.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
