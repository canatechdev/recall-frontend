import "./BrandCard.css";

const BrandCard = ({ brand, onClick }) => {

  // prevents crash if brand is undefined
  if (!brand) return null;

  return (
    <div className="mobile-brands-card" onClick={onClick}>
      
      <div className="mobile-brands-logo-box">
        <img
          src={brand?.logo}
          alt={brand?.name}
          className="mobile-brands-logo"
        />
      </div>

      <p className="mobile-brands-title">
        {brand?.name}
      </p>

    </div>
  );
};

export default BrandCard;
