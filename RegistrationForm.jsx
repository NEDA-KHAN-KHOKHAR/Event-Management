import { useState } from "react";
import { CheckCircle, Send } from "lucide-react";

const INITIAL = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  category: "",
  message: "",
};

const CATEGORIES = {
  Participant: [
    "General Attendee",
    "Student Delegate",
    "Press / Media",
    "VIP Guest",
  ],
  Sponsor: [
    "Title Sponsor",
    "Gold Sponsor",
    "Silver Sponsor",
    "Bronze Sponsor",
    "Exhibition Booth",
  ],
};

export default function RegistrationForm() {
  const [type, setType] = useState("Participant"); // 'Participant' | 'Sponsor'
  const [form, setForm] = useState(INITIAL);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.email.trim()) e.email = "Email address is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.organization.trim()) e.organization = "Organization is required.";
    if (!form.category) e.category = "Please select a category.";
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: "" }));
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="row gy-5 align-items-start">
          {/* Left info */}
          <div className="col-lg-5" data-aos="fade-right">
            <span
              className="sec-eyebrow"
              style={{ color: "var(--blue-light)" }}
            >
              Join Us
            </span>
            <h2 className="sec-title light">
              Register for <span className="hl">ConventionX 2026</span>
            </h2>
            <div className="divider" />
            <p className="sec-desc light">
              Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam.
            </p>

            {/* Quick facts */}
            <div className="mt-4 d-flex flex-column gap-3">
              {[
                { label: "📅 Event Dates", val: "19 – 21 November 2026" },
                { label: "📍 Venue", val: "Lorem Ipsum Exhibition Centre" },
                {
                  label: "👥 Expected Attendees",
                  val: "8,000+ Business Visitors",
                },
                { label: "🎫 Entry", val: "Free for Registered Participants" },
              ].map((f, i) => (
                <div
                  key={i}
                  style={{
                    fontFamily: "var(--fh)",
                    fontSize: "1.1rem",
                    color: "rgba(255,255,255,.65)",
                  }}
                >
                  <strong style={{ color: "#fff", fontSize: "1.1rem" }}>
                    {f.label}:
                  </strong>{" "}
                  {f.val}
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="col-lg-7" data-aos="fade-left">
            <div className="reg-form-wrap">
              {submitted ? (
                <div className="form-success">
                  <CheckCircle
                    size={48}
                    style={{ color: "var(--accent2)", marginBottom: 16 }}
                  />
                  <div
                    style={{
                      fontFamily: "var(--fh)",
                      fontWeight: 800,
                      fontSize: "1.3rem",
                      marginBottom: 8,
                    }}
                  >
                    Registration Successful!
                  </div>
                  <div
                    style={{
                      fontSize: "1rem",
                      color: "rgba(255,255,255,.6)",
                      marginBottom: 20,
                    }}
                  >
                    Thank you,{" "}
                    <strong style={{ color: "#fff" }}>{form.name}</strong>! We
                    have received your registration as a{" "}
                    <strong style={{ color: "var(--accent)" }}>{type}</strong>.
                    A confirmation email has been sent to{" "}
                    <strong>{form.email}</strong>.
                  </div>
                  <button className="btn-cta" onClick={handleReset}>
                    Register Another
                  </button>
                </div>
              ) : (
                <>
                  {/* Type Toggle */}
                  <div className="reg-toggle" data-aos="zoom-in">
                    {["Participant", "Sponsor"].map((t) => (
                      <button
                        key={t}
                        className={`reg-toggle-btn${type === t ? " active" : ""}`}
                        onClick={() => {
                          setType(t);
                          setForm((f) => ({ ...f, category: "" }));
                        }}
                      >
                        {t === "Participant" ? "🎫" : "🤝"} {t}
                      </button>
                    ))}
                  </div>

                  <div className="row g-3">
                    {/* Full Name */}
                    <div className="col-sm-6">
                      <label className="form-label-custom">Full Name *</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Lorem Ipsum"
                        className="form-control-custom"
                      />
                      {errors.name && (
                        <div
                          style={{
                            color: "#f87171",
                            fontSize: ".8rem",
                            marginTop: 4,
                          }}
                        >
                          {errors.name}
                        </div>
                      )}
                    </div>

                    {/* Email */}
                    <div className="col-sm-6">
                      <label className="form-label-custom">
                        Email Address *
                      </label>
                      <input
                        name="email"
                        value={form.email}
                        type="email"
                        onChange={handleChange}
                        placeholder="lorem@ipsum.com"
                        className="form-control-custom"
                      />
                      {errors.email && (
                        <div
                          style={{
                            color: "#f87171",
                            fontSize: ".8rem",
                            marginTop: 4,
                          }}
                        >
                          {errors.email}
                        </div>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="col-sm-6">
                      <label className="form-label-custom">Phone Number</label>
                      <input
                        name="phone"
                        value={form.phone}
                        type="tel"
                        onChange={handleChange}
                        placeholder="+91 00000 00000"
                        className="form-control-custom"
                      />
                    </div>

                    {/* Organization */}
                    <div className="col-sm-6">
                      <label className="form-label-custom">
                        Organization *
                      </label>
                      <input
                        name="organization"
                        value={form.organization}
                        onChange={handleChange}
                        placeholder="Dolor Sit Amet Pvt. Ltd."
                        className="form-control-custom"
                      />
                      {errors.organization && (
                        <div
                          style={{
                            color: "#f87171",
                            fontSize: ".8rem",
                            marginTop: 4,
                          }}
                        >
                          {errors.organization}
                        </div>
                      )}
                    </div>

                    {/* Category */}
                    <div className="col-12">
                      <label className="form-label-custom">
                        {type === "Participant"
                          ? "Participant Category"
                          : "Sponsorship Tier"}{" "}
                        *
                      </label>
                      <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        className="form-control-custom"
                      >
                        <option value="">— Select Category —</option>
                        {CATEGORIES[type].map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      {errors.category && (
                        <div
                          style={{
                            color: "#f87171",
                            fontSize: ".8rem",
                            marginTop: 4,
                          }}
                        >
                          {errors.category}
                        </div>
                      )}
                    </div>

                    {/* Message */}
                    <div className="col-12">
                      <label className="form-label-custom">
                        Message / Requirements
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit..."
                        className="form-control-custom"
                        style={{ resize: "vertical" }}
                      />
                    </div>

                    {/* Submit */}
                    <div className="col-12 mt-2">
                      <button
                        className="btn-cta w-100 justify-content-center"
                        onClick={handleSubmit}
                      >
                        <Send size={16} />
                        {type === "Participant"
                          ? "Register as Participant"
                          : "Submit Sponsor Enquiry"}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
