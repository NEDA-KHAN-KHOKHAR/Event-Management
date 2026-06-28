const TIERS = [
  {
    label: "Title Sponsor",
    sponsors: [
      {
        name: "Acme Ventures",
        img: "https://placehold.co/160x60/ffffff/2563eb?text=ACME+VENTURES",
      },
    ],
  },
  {
    label: "Gold Sponsors",
    sponsors: [
      {
        name: "Ipsum Ltd",
        img: "https://placehold.co/160x60/ffffff/f97316?text=IPSUM+LTD",
      },
      {
        name: "Dolor Inc",
        img: "https://placehold.co/160x60/ffffff/2563eb?text=DOLOR+INC",
      },
      {
        name: "Sit Amet Co",
        img: "https://placehold.co/160x60/ffffff/22c55e?text=SIT+AMET+CO",
      },
      {
        name: "Curabitur Tech",
        img: "https://placehold.co/160x60/ffffff/7c3aed?text=CURABITUR+TECH",
      },
    ],
  },
  {
    label: "Silver Sponsors",
    sponsors: [
      {
        name: "Consectetur",
        img: "https://placehold.co/160x60/ffffff/7c3aed?text=CONSECTETUR",
      },
      {
        name: "Adipiscing",
        img: "https://placehold.co/160x60/ffffff/0d9488?text=ADIPISCING",
      },
      {
        name: "Elit Sed",
        img: "https://placehold.co/160x60/ffffff/b45309?text=ELIT+SED",
      },
      {
        name: "Eiusmod",
        img: "https://placehold.co/160x60/ffffff/dc2626?text=EIUSMOD",
      },
      {
        name: "Pellentesque",
        img: "https://placehold.co/160x60/ffffff/0ea5e9?text=PELLENTESQUE",
      },
    ],
  },
  {
    label: "Bronze Sponsors",
    sponsors: [
      {
        name: "Tempor Co",
        img: "https://placehold.co/160x60/ffffff/0d2b5e?text=TEMPOR+CO",
      },
      {
        name: "Incididunt",
        img: "https://placehold.co/160x60/ffffff/0d2b5e?text=INCIDIDUNT",
      },
      {
        name: "Labore Ltd",
        img: "https://placehold.co/160x60/ffffff/0d2b5e?text=LABORE+LTD",
      },
      {
        name: "Mollis Group",
        img: "https://placehold.co/160x60/ffffff/f59e0b?text=MOLLIS+GROUP",
      },
      {
        name: "Nibh Works",
        img: "https://placehold.co/160x60/ffffff/22c55e?text=NIBH+WORKS",
      },
    ],
  },
  {
    label: "Association Partners",
    sponsors: [
      {
        name: "ECSI Dolor",
        img: "https://placehold.co/160x60/ffffff/0d2b5e?text=ECSI+DOLOR",
      },
      {
        name: "IPA Lorem",
        img: "https://placehold.co/160x60/ffffff/0d2b5e?text=IPA+LOREM",
      },
      {
        name: "APC Ipsum",
        img: "https://placehold.co/160x60/ffffff/0d2b5e?text=APC+IPSUM",
      },
      {
        name: "Forum Nexus",
        img: "https://placehold.co/160x60/ffffff/2563eb?text=FORUM+NEXUS",
      },
      {
        name: "Guild Partners",
        img: "https://placehold.co/160x60/ffffff/7c3aed?text=GUILD+PARTNERS",
      },
    ],
  },
];

export default function Sponsors() {
  return (
    <section id="sponsors">
      <div className="container">
        <div className="text-center mb-2" data-aos="fade-up">
          <span className="sec-eyebrow" style={{ color: "var(--blue-light)" }}>
            Our Partners
          </span>
          <h2 className="sec-title light">
            Sponsors & <span className="hl">Exhibitors</span>
          </h2>
          <p className="sec-desc light mx-auto mt-2">
            Lorem ipsum dolor sit amet consectetur adipiscing elit — industry
            leaders driving lorem ipsum innovation.
          </p>
        </div>

        {TIERS.map((tier, ti) => (
          <div key={ti} data-aos="fade-up" data-aos-delay={ti * 80}>
            <div className="spon-tier-label">{tier.label}</div>
            <div className="row g-3 mb-2">
              {tier.sponsors.map((sp, si) => (
                <div
                  key={si}
                  className={
                    tier.label === "Title Sponsor"
                      ? "col-12 col-md-6 col-lg-4"
                      : "col-6 col-md-4 col-lg-3"
                  }
                >
                  <div className="spon-logo" aria-label={sp.name} title={sp.name}>
                    <img src={sp.img} alt={sp.name} loading="lazy" />
                    <div className="spon-logo-fallback">{sp.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
