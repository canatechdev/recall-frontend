
import React from "react";
import "./SeriesCard.css";

const SeriesCard = ({ item, onClick }) => {

  if (!item) return null;

  const handleClick = () => {
    if (onClick) {
      onClick(item);
    }
  };

  return (
    <div
      className="series-card"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") handleClick();
      }}
    >
      <span className="series-name">
        {item.name}
      </span>
    </div>
  );
};

export default SeriesCard;

