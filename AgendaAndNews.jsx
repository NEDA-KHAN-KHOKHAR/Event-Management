import React from "react";

const AGENDA_DAYS = [
  {
    day: "Day 1",
    date: "19 Nov 2026",
    events: [
      {
        time: "09:00 AM",
        title: "Lorem Ipsum Opening Ceremony",
        type: "Keynote",
        desc: "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
      },
      {
        time: "10:30 AM",
        title: "Panel: Dolor Sit Amet Industry",
        type: "Panel",
        desc: "Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi.",
      },
      {
        time: "12:00 PM",
        title: "Networking Luncheon & B2B Meetings",
        type: "Networking",
        desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
      },
      {
        time: "02:00 PM",
        title: "Magna Aliqua Technology Workshop",
        type: "Workshop",
        desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.",
      },
      {
        time: "04:30 PM",
        title: "Eiusmod Tempor Product Launch",
        type: "Launch",
        desc: "Deserunt mollit anim id est laborum sed ut perspiciatis unde omnis iste.",
      },
    ],
  },
  {
    day: "Day 2",
    date: "20 Nov 2026",
    events: [
      {
        time: "09:30 AM",
        title: "Adipiscing Conference Plenary Session",
        type: "Session",
        desc: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
      },
      {
        time: "11:00 AM",
        title: "Innovation Showcase: Consectetur Solutions",
        type: "Showcase",
        desc: "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet consectetur.",
      },
      {
        time: "12:30 PM",
        title: "VIP Buyer–Seller Roundtable",
        type: "Networking",
        desc: "Ut labore et dolore magnam aliquam quaerat voluptatem ut enim minima.",
      },
      {
        time: "02:30 PM",
        title: "Incididunt Digital Transformation Talk",
        type: "Keynote",
        desc: "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam.",
      },
      {
        time: "05:00 PM",
        title: "Evening Gala & Awards Ceremony",
        type: "Awards",
        desc: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis.",
      },
    ],
  },
  {
    day: "Day 3",
    date: "21 Nov 2026",
    events: [
      {
        time: "09:00 AM",
        title: "Labore Future Trends Forum",
        type: "Forum",
        desc: "Nam libero tempore cum soluta nobis est eligendi optio cumque nihil impedit.",
      },
      {
        time: "10:30 AM",
        title: "Startup Pitches: Dolore Innovations",
        type: "Startup",
        desc: "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus.",
      },
      {
        time: "12:00 PM",
        title: "Sustainability in Lorem Industry",
        type: "Session",
        desc: "Itaque earum rerum hic tenetur a sapiente delectus ut aut reiciendis voluptatibus.",
      },
      {
        time: "02:00 PM",
        title: "Closing Ceremony & Next Steps",
        type: "Closing",
        desc: "Quis nostrum exercitationem ullam corporis suscipit laboriosam nisi ut aliquid.",
      },
    ],
  },
];

const TYPE_COLORS = {
  Keynote: "#2563eb",
  Panel: "#2563eb",
  Networking: "#2563eb",
  Workshop: "#2563eb",
  Launch: "#2563eb",
  Session: "#2563eb",
  Showcase: "#2563eb",
  Awards: "#2563eb",
  Forum: "#2563eb",
  Startup: "#2563eb",
  Closing: "#2563eb",
};

const NEWS_ITEMS = [
  {
    date: "15 Oct 2026",
    tag: "Update",
    title: "Lorem Ipsum Convention Announces Record-Breaking Exhibitor Count",
    desc: "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam.",
    descPop: "POP Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam.",
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
  },
  {
    date: "01 Oct 2026",
    tag: "News",
    title:
      "New Keynote Speaker Confirmed: Dr. Adipiscing Elit from Dolor University",
    desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    descPop: "POP2 Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam.",
    img: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&q=80",
  },
  {
    date: "20 Sep 2026",
    tag: "Announcement",
    title: "Early Bird Registration Extended Until 30 October 2026",
    desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    descPop: "POP3 Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam.", 
    img: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=400&q=80",
  },
  {
    date: "05 Sep 2026",
    tag: "Press",
    title:
      "Lorem Convention Partners with Global Industry Leaders for 2026 Edition",
    desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    descPop: "POP4 Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam.",
    img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&q=80",
  },
  {
    date: "18 Aug 2026",
    tag: "Update",
    title: "Venue Expansion: 40,000 Sq.Ft Exhibition Space Confirmed",
    desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem.",
    descPop: "POP5 Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam.",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80",
  },
  {
    date: "01 Aug 2026",
    tag: "News",
    title:
      "International Delegation from 20+ Countries to Attend Lorem Convention",
    desc: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni dolores.",
    descPop: "POP6 Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam.",
    img: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&q=80",
  },
];

const TAG_COLORS = {
  Update: "#2563eb",
  News: "#22c55e",
  Announcement: "#f97316",
  Press: "#7c3aed",
};

export default function AgendaAndNews() {
  const [isNewsOpen, setIsNewsOpen] = React.useState(false);
  const [activeNewsIndex, setActiveNewsIndex] = React.useState(0);

  const activeNews = NEWS_ITEMS[activeNewsIndex];

  React.useEffect(() => {
    if (!isNewsOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsNewsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isNewsOpen]);

  return (
    <>
      {/* ===== AGENDA ===== */}
      <section
        id="agenda"
        data-aos="fade-up"
        data-aos-delay="140"
        style={{ padding: "100px 0", background: "#f0f3ff" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div style={{ textAlign: "center", marginBottom: 56 }}>
                <span className="sec-eyebrow">Schedule</span>
                <h2 className="sec-title">
                  Event <span className="hl">Agenda</span>
                </h2>
              </div>
            </div>
          </div>
          <div className="row g-4 eventDiv">
            {AGENDA_DAYS.map((day) => (
              <div key={day.day} className="col-12 col-md-6 col-lg-4">
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 14,
                    overflow: "hidden",
                    border: "1px solid rgba(10,22,40,.1)",
                    boxShadow: "0 4px 20px rgba(10,22,40,.06)",
                    height: "100%",
                  }}
                >
                  <div
                    style={{
                      background: "linear-gradient(135deg,#0d2b5e,#2563eb)",
                      padding: "20px 24px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: "1.8rem",
                        color: "#fff",
                        letterSpacing: 2,
                      }}
                    >
                      {day.day}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 600,
                        fontSize: "1.1rem",
                        color: "rgba(255,255,255,.65)",
                        letterSpacing: 1,
                      }}
                    >
                      {day.date}
                    </div>
                  </div>

                  {/* Events list */}
                  <div style={{ padding: "16px 0" }}>
                    {day.events.map((ev, i) => (
                      <div
                        key={i}
                        style={{
                          padding: "14px 24px",
                          borderBottom:
                            i < day.events.length - 1
                              ? "1px solid rgba(10,22,40,.07)"
                              : "none",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 12,
                          }}
                        >
                          <div
                            style={{
                              flexShrink: 0,
                              fontFamily: "'Barlow Condensed', sans-serif",
                              fontWeight: 700,
                              fontSize: "1rem",
                              color: "#f97316",
                              marginTop: 3,
                              minWidth: 72,
                            }}
                          >
                            {ev.time}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                marginBottom: 4,
                              }}
                            >
                              <span
                                style={{
                                  background: TYPE_COLORS[ev.type] || "#64748b",
                                  color: "#fff",
                                  fontFamily: "'Barlow Condensed', sans-serif",
                                  fontWeight: 700,
                                  fontSize: "1rem",
                                  letterSpacing: 1,
                                  textTransform: "uppercase",
                                  padding: "2px 8px",
                                  borderRadius: 4,
                                }}
                              >
                                {ev.type}
                              </span>
                            </div>
                            <div
                              style={{
                                fontFamily: "'Barlow Condensed', sans-serif",
                                fontWeight: 700,
                                fontSize: "1.2rem",
                                color: "#0d2b5e",
                                marginBottom: 4,
                              }}
                            >
                              {ev.title}
                            </div>
                            <div
                              style={{
                                fontFamily: "'Barlow', sans-serif",
                                fontSize: ".8rem",
                                color: "#94a3b8",
                                lineHeight: 1.6,
                              }}
                            >
                              {ev.desc}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EVENT NEWS ===== */}
      <section
        id="news"
        data-aos="fade-up"
        data-aos-delay="180"
        style={{ padding: "100px 0", background: "#fff" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div style={{ textAlign: "center", marginBottom: 56 }}>
                <span className="sec-eyebrow">Latest</span>
                <h2 className="sec-title">
                  Event <span className="hl">News & Updates</span>
                </h2>
              </div>
            </div>
          </div>

          <div className="row g-4">
            {NEWS_ITEMS.map((n, i) => (
              <div key={i} className="col-12 col-md-4">
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 14,
                    overflow: "hidden",
                    border: "1px solid rgba(10,22,40,.1)",
                    transition: "transform .3s, box-shadow .3s",
                    height: "100%",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.boxShadow =
                      "0 20px 60px rgba(10,22,40,.14)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{ position: "relative", overflow: "hidden" }}>
                    <img
                      src={n.img}
                      alt={n.title}
                      style={{
                        width: "100%",
                        height: 240,
                        objectFit: "cover",
                        display: "block",
                        transition: "transform .5s",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: 12,
                        left: 12,
                        background: TAG_COLORS[n.tag] || "#2563eb",
                        color: "#fff",
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: ".7rem",
                        letterSpacing: 1,
                        textTransform: "uppercase",
                        padding: "3px 10px",
                        borderRadius: 4,
                      }}
                    >
                      {n.tag}
                    </span>
                  </div>
                  <div style={{ padding: "20px 24px" }}>
                    <div
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 600,
                        fontSize: ".8rem",
                        color: "#94a3b8",
                        letterSpacing: 1,
                        marginBottom: 8,
                      }}
                    >
                      <span style={{ marginRight: "5px" }}>
                        <i className="bi bi-calendar3 me-1" />
                      </span>
                      {n.date}
                    </div>
                    <h3
                      style={{
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: "1.05rem",
                        color: "#0d2b5e",
                        lineHeight: 1.3,
                        marginBottom: 10,
                      }}
                    >
                      {n.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: "'Barlow', sans-serif",
                        fontSize: "1.1rem",
                        color: "#334155",
                        lineHeight: 1.7,
                      }}
                    >
                      {n.desc}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveNewsIndex(i);
                        setIsNewsOpen(true);
                      }}
                      aria-haspopup="dialog"
                      aria-expanded={isNewsOpen && activeNewsIndex === i}
                      style={{
                        appearance: "none",
                        border: "none",
                        background: "transparent",
                        padding: 0,
                        marginTop: 14,
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontWeight: 700,
                        fontSize: "1.1rem",
                        color: "#2563eb",
                        letterSpacing: 0.5,
                        textTransform: "uppercase",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <span>Read More</span>
                      <i className="bi bi-arrow-right" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWS MODAL ===== */}
      {isNewsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="News details"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setIsNewsOpen(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(2, 6, 23, 0.6)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "18px",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 760,
              borderRadius: 16,
              background: "#fff",
              border: "1px solid rgba(10,22,40,.12)",
              boxShadow: "0 30px 120px rgba(2,6,23,.35)",
              overflow: "hidden",
            }}
          >
            <div style={{ position: "relative" }}>
              <button
                type="button"
                onClick={() => setIsNewsOpen(false)}
                aria-label="Close"
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  border: "1px solid rgba(255,255,255,.35)",
                  background: "rgba(2,6,23,.35)",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  fontSize: 18,
                }}
              >
                ×
              </button>
            </div>

            <div style={{ padding: "22px 22px 26px" }}>
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 600,
                  fontSize: ".85rem",
                  color: "#94a3b8",
                  letterSpacing: 1,
                  marginBottom: 10,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <i className="bi bi-calendar3" />
                {activeNews.date}
              </div>

              <h3
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 800,
                  fontSize: "1.6rem",
                  color: "#0d2b5e",
                  lineHeight: 1.25,
                  marginBottom: 12,
                }}
              >
                {activeNews.title}
              </h3>

              <p
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontSize: "1.05rem",
                  color: "#334155",
                  lineHeight: 1.8,
                  margin: 0,
                }}
              >
                {activeNews.descPop}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ===== END NEWS MODAL ===== */}
    </>
  );
}
