import useCounter from "../hooks/useCounter";

const STATS = [
  { target: 170, suffix: "+", label: "Exhibitors" },
  { target: 8000, suffix: "+", label: "Business Visitors" },
  { target: 40, suffix: "+", label: "Speakers" },
  { target: 3, suffix: "", label: "Days of Innovation" },
  { target: 20, suffix: "+", label: "Countries" },
  { target: 50, suffix: "+", label: "Product Launches" },
];

function CounterItem({ target, suffix, label, delay }) {
  const { ref, count } = useCounter(target);
  return (
    <div className="col-6 col-md-4 col-lg-2">
      <div
        className="ctr-item"
        ref={ref}
        data-aos="fade-up"
        data-aos-delay={delay}
      >
        <div className="ctr-num">
          {count}
          {suffix}
        </div>
        <div className="ctr-label">{label}</div>
      </div>
    </div>
  );
}

export default function Counter() {
  return (
    <section id="counter">
      <div className="container">
        <div className="row g-0">
          {STATS.map((s, i) => (
            <CounterItem key={s.label} {...s} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}
