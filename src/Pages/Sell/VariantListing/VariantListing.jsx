import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import VariantCard from "../../../Components/cards/VariantCard/VariantCard";
import { getVariantsByModel } from "../../../api/services";
import "./VariantListing.css";

const VariantListing = () => {

  const { category, brand, model } = useParams();
  const navigate = useNavigate();

  const [variants, setVariants] = useState([]);
  const [modelData, setModelData] = useState(null);
  const [loading, setLoading] = useState(true);

  const BASE_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {

    const fetchVariants = async () => {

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
        setVariants(variantsList);

      } catch (err) {
        console.log("Variant API error", err);
      } finally {
        setLoading(false);
      }

    };

    fetchVariants();

  }, [brand, model]);


  if (loading) {
    return <div className="variant-loading">Loading...</div>;
  }


  return (

    <div className="sell-wrapper">

      <h2 className="page-title">
        Sell Your {modelData?.name} For Best Price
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

          <div className="rating">
            ⭐⭐⭐⭐⭐
            <span>4.8 (200+ Reviews)</span>
          </div>

          <p className="sell-desc">
            Sell your used {modelData?.name} with Recello
            for best price and instant cash.
          </p>

        </div>


        {/* RIGHT SIDE */}
        <div className="sell-right">

          <h3>Select Your Storage Variant</h3>

          <div className="variant-grid">

            {variants.map((variant) => (

              <VariantCard
                key={variant.id}
                variant={variant}
                active={false}
                onClick={(v) => {

                  // ✅ DEBUG (check id coming or not)
                  console.log("SELECTED VARIANT ID:", v.id);

                  // ✅ FIX: use ID instead of slug
                  navigate(
                    `/sell/${category}/${brand}/${model}/${v.id}`,
                    {
                      state: {
                        modelName: modelData?.name,
                        image: modelData?.image || modelData?.url,
                        variantName: v.name, // optional
                      },
                    }
                  );

                }}
              />

            ))}

          </div>

        </div>

      </div>

    </div>

  );

};

export default VariantListing;