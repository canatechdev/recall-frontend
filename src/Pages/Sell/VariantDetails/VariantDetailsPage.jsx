import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getVariantsByModel } from "../../../api/services";
import VariantCard from "../../../Components/cards/VariantCard/VariantCard";

const VariantDetailsPage = () => {

  const { category, brand, model, variant } = useParams();
  const navigate = useNavigate();

  const [modelData, setModelData] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);

  const BASE_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {

    const fetchData = async () => {

      try {
        const res = await getVariantsByModel(brand, model);
        const raw = res.data;

        let modelInfo = null;
        let variantsList = [];

        if (Array.isArray(raw)) {
          modelInfo = raw[0];
          variantsList = raw[0]?.variants || [];
        } else if (raw?.model) {
          modelInfo = raw.model;
          variantsList = raw.variants || [];
        } else {
          modelInfo = raw;
          variantsList = raw?.variants || [];
        }

        setModelData(modelInfo);

        // ✅ FIX: match by ID (NOT slug)
        const found = variantsList.find(
          (v) => String(v.id) === String(variant)
        );

        console.log("SELECTED VARIANT:", found);

        setSelectedVariant(found);

      } catch (err) {
        console.log("Error fetching variant details:", err);
      }

    };

    fetchData();

  }, [brand, model, variant]);


  // ✅ HANDLE NAVIGATION TO EVALUATE PAGE
  const handleEvaluate = () => {

    if (!selectedVariant) {
      alert("Variant not selected properly");
      return;
    }

    navigate(
      `/sell/${category}/${brand}/${model}/${variant}/evaluate`,
      {
        state: {
          modelName: modelData?.name,
          image: modelData?.image || modelData?.url,
          variantName: selectedVariant.name,
          basePrice: selectedVariant.base_price,
        },
      }
    );

  };


  if (!selectedVariant) {
    return <p>Loading...</p>;
  }


  return (

    <div className="sell-wrapper">

      <h2 className="page-title">
        Sell Your {modelData?.name}
      </h2>

      <div className="sell-card">

        {/* LEFT SIDE */}
        <div className="sell-left">

          <img
            src={
              modelData?.url
                ? `${BASE_URL}/uploads/${modelData.url}`
                : modelData?.image
                ? `${BASE_URL}/uploads/${modelData.image}`
                : "/no-image.png"
            }
            alt={modelData?.name}
          />

          <p className="sell-desc">
            Sell your used {modelData?.name} for best price.
          </p>

        </div>


        {/* RIGHT SIDE */}
        <div className="sell-right">

          <h3>Selected Variant</h3>

          <VariantCard
            variant={selectedVariant}
            active={true}
          />

          {/* PRICE */}
          <div className="price-box">

            <p className="price-label">Estimated Price</p>

            <span className="price">
              ₹ {selectedVariant.base_price}
            </span>

            {/* BUTTON */}
            <button
              className="get-value-btn"
              onClick={handleEvaluate}
            >
              Get Exact Value
            </button>

          </div>

        </div>

      </div>

    </div>

  );

};

export default VariantDetailsPage;