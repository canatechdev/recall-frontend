import React from "react";
import { useLocation } from "react-router-dom";
import "./CheckoutPage.css";

const CheckoutPage = () => {
  const location = useLocation();

  const finalPrice = location.state?.finalPrice || 0;
  const modelName = location.state?.modelName || "Device Name";
  const image = location.state?.image;
  const variantName = location.state?.variantName || "Variant";

  const BASE_URL = import.meta.env.VITE_API_URL;

  return (
    <div className="checkout-main">

      {/* LEFT SECTION */}
      <div className="checkout-left">

        <p className="offer-text">Offer ready – instant payout</p>

        <div className="product-row">
          <img
            src={image ? `${BASE_URL}/uploads/${image}` : "/no-image.png"}
            alt={modelName}
          />

          <div className="product-info">
            <h2>{modelName}</h2>
            <p className="variant">{variantName}</p>

            <div className="price-row">
              <h1>₹{Number(finalPrice).toLocaleString("en-IN")}</h1>
              <span className="badge">✔ Guaranteed</span>
            </div>

            <p className="recalculate">Recalculate</p>
          </div>
        </div>

        {/* CHECKBOX SECTION */}
        <div className="check-section">
          <label>
            <input type="checkbox" defaultChecked />
            Receive updates via Whatsapp
          </label>

          <label>
            <input type="checkbox" defaultChecked />
            I agree to the terms and conditions and understand that the final value may change after inspection.
          </label>
        </div>

        {/* CTA BUTTON */}
        <button className="cta-btn">
          Get My ₹{Number(finalPrice).toLocaleString("en-IN")} Now →
        </button>

      </div>

      {/* RIGHT SECTION */}
      <div className="checkout-right">

        <h3 className="summary-title">Payment Summary</h3>

        <div className="summary-row">
          <span>Base Price</span>
          <span>₹{Number(finalPrice).toLocaleString("en-IN")}</span>
        </div>

        <div className="summary-row">
          <span>Pickup Fee</span>
          <span className="free">Free</span>
        </div>

        <div className="summary-row">
          <span>Processing Fee</span>
          <span>₹0</span>
        </div>

        <div className="summary-row">
          <span>Promo Code</span>
          <span className="green">+₹0</span>
        </div>

        <hr />

        <div className="summary-row total">
          <span>Final Offer</span>
          <span>₹{Number(finalPrice).toLocaleString("en-IN")}</span>
        </div>

      </div>

    </div>
  );
};

export default CheckoutPage;