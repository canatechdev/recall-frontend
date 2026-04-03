import React, { useEffect, useState } from "react";
import "./Brand_CategoryListing.css";
import { useParams } from "react-router-dom";
import { getBrandsByCategory } from "../../../api/services";
import DeviceCard from "../../../components/cards/DeviceCard/DeviceCard";

const Brand_CategoryListing = () => {

  const { category } = useParams();

  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

const formattedCategory = category
  ?.replace(/^sell-/, "")
  ?.replace(/-/g, " ")
  ?.replace(/\b\w/g, (l) => l.toUpperCase());
  useEffect(() => {

    const fetchBrands = async () => {

      try {

        const res = await getBrandsByCategory(category);

        if (Array.isArray(res.data)) {
          setBrands(res.data);
        } else {
          setBrands([]);
        }

      } catch (err) {

        console.error("Brand API error:", err);
        setError(true);

      } finally {

        setLoading(false);

      }

    };

    if (category) {
      fetchBrands();
    }

  }, [category]);

  if (loading) return <p style={{ padding: "20px" }}>Loading brands...</p>;
  if (error) return <p style={{ padding: "20px" }}>Failed to load brands</p>;
  if (!brands.length) return <p style={{ padding: "20px" }}>No brands found</p>;

  return (

    <section className="brand-page">

 
<div className="brand-header">

 <h1>
  Sell <span className="used-text">Used</span>{" "}
  <span className="category-text">{formattedCategory}</span>{" "}
  Online at <span className="best-price-text">Best Price</span>
</h1>

  <p>
    Get the best price with free pickup & instant payment.
  </p>

  <h3 className="brand-subtitle">
    Choose Your {formattedCategory} Brand To Get The Best Price
  </h3>

</div>

      <div className="brand-grid">

        {brands.map((brand) => (

          <DeviceCard
            key={brand.id}
            item={brand}
            link={`/sell/${category}/${brand.slug}`}
          />

        ))}

      </div>

    </section>

  );

};

export default Brand_CategoryListing;