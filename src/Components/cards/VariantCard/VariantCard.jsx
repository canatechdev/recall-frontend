
import React from "react";
import "./VariantCard.css";

const VariantCard = ({ variant, active, onClick }) => {

  return (

    <div
      className={`variant-card ${active ? "active" : ""}`}
      onClick={() => onClick(variant)}
    >

      <div className="variant-radio">
        <span className="radio-circle"></span>
      </div>

      <span className="variant-name">
        {variant.name}
      </span>

    </div>

  );

};

export default VariantCard;

