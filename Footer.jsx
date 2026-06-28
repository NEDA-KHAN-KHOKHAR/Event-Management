import { Twitter, Linkedin, Instagram, Youtube, Facebook } from "lucide-react";

const LINKS = {
  "Quick Links": [
    "About the Event",
    "Agenda & Schedule",
    "Featured Speakers",
    "Sponsors & Exhibitors",
    "Register Now",
  ],
  "Event Info": [
    "Venue Details",
    "Travel & Stay",
    "FAQs",
    "Press Kit",
    "Contact Us",
  ],
  Connect: [
    "Newsletter",
    "Become a Sponsor",
    "Speaker Proposal",
    "Media Partners",
    "Association Partners",
  ],
};

const SOCIALS = [
  { icon: <Twitter size={16} />, href: "#" },
  { icon: <Linkedin size={16} />, href: "#" },
  { icon: <Instagram size={16} />, href: "#" },
  { icon: <Youtube size={16} />, href: "#" },
  { icon: <Facebook size={16} />, href: "#" },
];

export default function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <div className="row gy-5">
          {/* Brand */}
          <div className="col-lg-4">
            <div className="footer-brand">CONVENTIONX</div>
            <div
              style={{
                fontFamily: "var(--fh)",
                fontSize: ".85rem",
                color: "var(--accent)",
                letterSpacing: 2,
                textTransform: "uppercase",
                marginTop: 4,
              }}
            >
              Lorem Ipsum Convention 2026
            </div>
            <p className="footer-desc">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam quis nostrud.
            </p>
            <div className="mt-4">
              {SOCIALS.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="social-icon"
                  onClick={(e) => e.preventDefault()}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav Links */}
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading} className="col-12 col-md-6 col-lg-2">
              <div className="footer-heading">{heading}</div>
              {links.map((l) => (
                <a
                  key={l}
                  href="#"
                  className="footer-link"
                  onClick={(e) => e.preventDefault()}
                >
                  {l}
                </a>
              ))}
            </div>
          ))}

          {/* Newsletter */}
          <div className="col-12 col-md-6 col-lg-2">
            <div className="footer-heading">Newsletter</div>
            <p
              style={{
                fontSize: ".85rem",
                color: "rgba(255,255,255,.4)",
                lineHeight: 1.7,
                marginBottom: 16,
              }}
            >
              Stay updated with lorem ipsum news and announcements.
            </p>
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                background: "rgba(255,255,255,.07)",
                border: "1px solid rgba(255,255,255,.15)",
                borderRadius: 8,
                padding: "10px 14px",
                color: "#fff",
                width: "100%",
                fontFamily: "var(--fb)",
                fontSize: ".88rem",
                marginBottom: 10,
              }}
            />
            <button
              className="btn-cta"
              style={{
                width: "100%",
                justifyContent: "center",
                fontSize: ".85rem",
                padding: "10px 16px",
              }}
            >
              Subscribe
            </button>
          </div>
        </div>

        <hr className="footer-divider" />
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div className="footer-copy">
            © 2026 ConventionX — Lorem Ipsum Convention. All rights reserved.
          </div>
          <div className="d-flex gap-3">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((l) => (
              <a
                key={l}
                href="#"
                className="footer-link"
                style={{ marginBottom: 0, fontSize: ".8rem" }}
                onClick={(e) => e.preventDefault()}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
