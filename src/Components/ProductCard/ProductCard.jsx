import React from "react";
import { Link } from "react-router-dom";
import { IMAGE_BASE } from "../../config";
import "./ProductCard.css";

const ProductCard = ({ product }) => {

  if (!product) return null;

  /* ===============================
     GET PRIMARY IMAGE
  =============================== */

  const primaryImage =
    product.images?.find(img => img.is_primary)?.url ||
    product.images?.[0]?.url ||
    "fallback-product.png";

  return (
    <Link
      to={`/product/${product.slug}`}
      className="product-card"
    >

      {/* PRODUCT IMAGE */}
      <div className="product-image-wrapper">

        <img
          src={`${IMAGE_BASE}/${primaryImage}`}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.target.src = "/fallback-product.png";
          }}
        />

      </div>

      {/* PRODUCT INFO */}
      <div className="product-info">

        <h3 className="product-name">
          {product.name || "Unnamed Product"}
        </h3>

        <p className="product-model">
          Model: {product.model || "N/A"}
        </p>

        <p className="product-brand">
          Brand: {product.vendor || "Unknown"}
        </p>

      </div>

    </Link>
  );
};

export default ProductCard;