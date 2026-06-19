import { Globe, Users, TrendingUp } from "lucide-react";
import './DisplayCards.css';

function DisplayCard({
  icon,
  title,
  description,
  date,
  index
}) {
  return (
    <div className={`display-card display-card-${index}`}>
      <div className="display-card-header">
        <span className="display-card-icon-wrapper">
          {icon}
        </span>
        <p className="display-card-title">{title}</p>
      </div>
      <p className="display-card-desc">{description}</p>
      <p className="display-card-date">{date}</p>
      <div className="display-card-fade"></div>
    </div>
  );
}

export default function DisplayCards({ cards }) {
  const defaultCards = [
    {
      icon: <Globe className="text-white" size={16} />,
      title: "Free Access",
      description: "100% of your money funds projects",
      date: "Transparency",
    },
    {
      icon: <Users className="text-white" size={16} />,
      title: "Locals For Locals",
      description: "Empowering local communities",
      date: "Community",
    },
    {
      icon: <TrendingUp className="text-white" size={16} />,
      title: "Real Impact",
      description: "Sustainable long-term growth",
      date: "Growth",
    },
  ];

  const displayCards = cards || defaultCards;

  return (
    <div className="display-cards-container">
      {displayCards.slice(0, 3).map((cardProps, index) => (
        <DisplayCard key={index} {...cardProps} index={index} />
      ))}
    </div>
  );
}
