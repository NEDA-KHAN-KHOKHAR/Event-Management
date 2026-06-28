const SPEAKERS = [
  {
    img: "https://placehold.co/400x440/0d2b5e/ffffff?text=Dr.+Lorem",
    name: "Dr. Lorem Ipsum",
    role: "Chief Technology Officer",
    org: "Dolor Sit Amet Corp., Mumbai",
    topic: "Next-Gen Nano Solutions for Industrial Protection",
    tag: "Keynote",
    tagColor: "#fff",
    tagBg: "var(--accent)",
    gradBg: "linear-gradient(135deg,#0d2b5e,#2563eb)",
  },
  {
    img: "https://placehold.co/400x440/064e3b/ffffff?text=Ms.+Amet",
    name: "Ms. Amet Consectetur",
    role: "Head of Sustainability",
    org: "Adipiscing Pvt. Ltd.",
    topic: "Sustainable Innovations for Green Manufacturing",
    tag: "Keynote",
    tagColor: "var(--navy)",
    tagBg: "var(--accent2)",
    gradBg: "linear-gradient(135deg,#064e3b,#0d9488)",
  },
  {
    img: "https://placehold.co/400x440/1e1b4b/ffffff?text=Prof.+Dolor",
    name: "Prof. Dolor Sit",
    role: "Professor & Research Lead",
    org: "IIT Lorem Ipsum, Tech Dept.",
    topic: "Advanced Research for E-Mobility Components",
    tag: "Panel",
    tagColor: "#fff",
    tagBg: "#a855f7",
    gradBg: "linear-gradient(135deg,#1e1b4b,#4338ca)",
  },
  {
    img: "https://placehold.co/400x440/7c2d12/ffffff?text=Mr.+Elit",
    name: "Mr. Elit Sed",
    role: "VP – Operations",
    org: "Lorem Ipsum Downstream",
    topic: "Digital Transformation in Industry Management",
    tag: "Workshop",
    tagColor: "#fff",
    tagBg: "#f97316",
    gradBg: "linear-gradient(135deg,#7c2d12,#c2410c)",
  },
  {
    img: "https://placehold.co/400x440/134e4a/ffffff?text=Dr.+Eiusmod",
    name: "Dr. Eiusmod Tempor",
    role: "Director, Innovation Lab",
    org: "Incididunt Technologies",
    topic: "Future of Lorem Ipsum in Global Markets",
    tag: "Session",
    tagColor: "#fff",
    tagBg: "#14b8a6",
    gradBg: "linear-gradient(135deg,#134e4a,#0f766e)",
  },
  {
    img: "https://placehold.co/400x440/312e81/ffffff?text=Ms.+Labore",
    name: "Ms. Labore Dolore",
    role: "CEO",
    org: "Magna Aliqua Enterprises",
    topic: "Regulatory Frameworks for Sustainable Dolor Ipsum",
    tag: "Keynote",
    tagColor: "#fff",
    tagBg: "#6366f1",
    gradBg: "linear-gradient(135deg,#312e81,#6366f1)",
  },
  {
    img: "https://placehold.co/400x440/4a1942/ffffff?text=Mr.+Veniam",
    name: "Mr. Veniam Quis",
    role: "Senior Researcher",
    org: "Nostrud University",
    topic: "AI Integration in Lorem Ipsum Processing",
    tag: "Panel",
    tagColor: "#fff",
    tagBg: "#ec4899",
    gradBg: "linear-gradient(135deg,#4a1942,#be185d)",
  },
  {
    img: "https://placehold.co/400x440/1c1917/ffffff?text=Dr.+Exercit",
    name: "Dr. Exercitation Ulla",
    role: "Policy Advisor",
    org: "Ministry of Lorem, Ipsum City",
    topic: "Policy & Governance for Industrial Consectetur",
    tag: "Workshop",
    tagColor: "var(--navy)",
    tagBg: "var(--yellow)",
    gradBg: "linear-gradient(135deg,#1c1917,#78350f)",
  },
];

export default function Speakers() {
  return (
    <section id="speakers">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="sec-eyebrow">Conference</span>
          <h2 className="sec-title">
            Featured <span className="hl">Speakers</span>
          </h2>
          <p className="sec-desc mx-auto mt-2">
            Industry leaders, researchers and policymakers sharing insights on
            lorem ipsum innovation and sustainability.
          </p>
        </div>

        <div className="row g-4">
          {SPEAKERS.map((s, i) => (
            <div
              key={i}
              className="col-sm-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay={40}
            >
              <div className="spk-card">
                <div className="spk-img-wrap" style={{ background: s.gradBg }}>
                  <img src={s.img} alt={s.name} />
                  <span
                    className="spk-tag"
                    style={{ background: s.tagBg, color: s.tagColor }}
                  >
                    {s.tag}
                  </span>
                </div>
                <div className="spk-body">
                  <div className="spk-name">{s.name}</div>
                  <div className="spk-role">{s.role}</div>
                  <div className="spk-org">{s.org}</div>
                  <div className="spk-topic">
                    <strong>Topic:</strong> {s.topic}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
