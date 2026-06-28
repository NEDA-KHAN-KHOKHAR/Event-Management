import {
  Star,
  CalendarCheck,
  MapPin,
  Users,
  Building,
  Zap,
} from "lucide-react";

const ITEMS = [
  { icon: <Star size={14} />, text: "ConventionX 2026" },
  { icon: <CalendarCheck size={14} />, text: "19–21 November 2026" },
  { icon: <MapPin size={14} />, text: "Lorem Exhibition Centre, Ipsum City" },
  { icon: <Users size={14} />, text: "8000+ Business Visitors Expected" },
  { icon: <Building size={14} />, text: "170+ Exhibitors" },
  { icon: <Zap size={14} />, text: "Lorem Tech Expo 2026" },
  { icon: <Star size={14} />, text: "Dolor Sit Amet Summit" },
  { icon: <CalendarCheck size={14} />, text: "CAGR 9% through 2030" },
];

// Duplicate for seamless loop
const ALL = [...ITEMS, ...ITEMS];

export default function Ticker() {
  return (
    <div className="ticker-wrap">
      <div className="ticker-inner">
        {ALL.map((item, i) => (
          <span key={i} className="ticker-item">
            {item.icon} {item.text}
            <span className="ticker-sep" style={{ marginLeft: 12 }}>
              |
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
