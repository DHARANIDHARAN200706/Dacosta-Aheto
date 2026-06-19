import React, { useState } from "react";
import { AnimatedCampaignCard } from "./ui/AnimatedCampaignCard";
import "./FeaturedCampaigns.css";

const initialCampaigns = [
  {
    imageSrc: "https://images.unsplash.com/photo-1542810634-71277d95dc82?q=80&w=600&auto=format&fit=crop",
    campaignName: "Education",
    campaignTitle: "Future Coders Academy",
    goal: "Goal: $50,000 to equip 500 students",
    tags: ["STEM", "Youth", "Technology"],
    launchDate: "Launching Next Week",
    variant: "pink",
  },
  {
    imageSrc: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=600&auto=format&fit=crop",
    campaignName: "Community",
    campaignTitle: "Tech Hub Infrastructure",
    goal: "Goal: $120,000 for building phase 1",
    tags: ["Infrastructure", "Access"],
    launchDate: "Active Now",
    variant: "yellow",
  },
  {
    imageSrc: "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=600&auto=format&fit=crop",
    campaignName: "Empowerment",
    campaignTitle: "Women in Tech Mentorship",
    goal: "Goal: 200 Mentors Matched",
    tags: ["Mentorship", "Diversity"],
    launchDate: "Enrolling Now",
    variant: "blue",
  },
];

export default function FeaturedCampaigns() {
  const [cards, setCards] = useState(initialCampaigns);

  const cardTransforms = [
    "card-left-back",
    "card-center-front",
    "card-right-back",
  ];

  const handleCardClick = (index) => {
    if (index === 1) return;
    const newCards = [...cards];
    const clickedCard = newCards.splice(index, 1)[0];
    newCards.splice(1, 0, clickedCard);
    setCards(newCards);
  };

  return (
    <section className="featured-campaigns-section" id="campaigns">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Make an Impact</span>
          <h2 className="section-title">Featured <span>Campaigns</span></h2>
        </div>
        
        <div className="campaign-cards-container">
          <div className="campaign-cards-wrapper">
            {cards.map((campaign, index) => (
              <AnimatedCampaignCard
                key={campaign.campaignTitle}
                {...campaign}
                onClick={() => handleCardClick(index)}
                className={`campaign-card-positioned ${cardTransforms[index]}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
