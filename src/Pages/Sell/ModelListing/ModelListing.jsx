import React, { useEffect, useState } from "react";
import "./ModelListing.css";
import { useParams } from "react-router-dom";
import DeviceCard from "../../../components/cards/DeviceCard/DeviceCard";

import {
  getModelsByBrand,
  getSeriesByBrand,
  getModelsBySeries
} from "../../../api/services";

const ModelListing = () => {

  const { category, brand } = useParams();

  const [models, setModels] = useState([]);
  const [series, setSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSeries, setSelectedSeries] = useState("");

  /* =============================
     LOAD BRAND DATA
  ============================= */
  useEffect(() => {

    const fetchBrandData = async () => {

      try {

        setLoading(true);

        const [modelsRes, seriesRes] = await Promise.all([
          getModelsByBrand(brand),
          getSeriesByBrand(brand)
        ]);

        setModels(modelsRes?.data || []);
        setSeries(seriesRes?.data || []);

      } catch (err) {

        console.error("Brand API error:", err);

      } finally {

        setLoading(false);

      }

    };

    if (brand) fetchBrandData();

  }, [brand]);


  /* =============================
     SERIES FILTER
  ============================= */
  const handleSeriesChange = async (e) => {

    const slug = e.target.value;

    setSelectedSeries(slug);

    try {

      setLoading(true);

      if (!slug) {

        const res = await getModelsByBrand(brand);
        setModels(res?.data || []);

      } else {

        const res = await getModelsBySeries(brand, slug);
        setModels(res?.data || []);

      }

    } catch (err) {

      console.error("Series models error:", err);

    } finally {

      setLoading(false);

    }

  };


  /* =============================
     LOADING
  ============================= */
  if (loading) {
    return (
      <section className="brand-page">
        <p className="loading-text">Loading devices...</p>
      </section>
    );
  }


  return (

    <section className="brand-page">

      {/* PAGE HEADER */}
      <div className="brand-header">
        <h1>Select {brand} Device</h1>
        <p>Choose your device to get the best price</p>
      </div>


      {/* MODEL TITLE + FILTER */}
      <div className="model-header">

        <h3 className="section-title">
          SELECT MODEL
        </h3>

        {series.length > 0 && (

          <div className="series-filter">

            <select
              className="series-dropdown"
              value={selectedSeries}
              onChange={handleSeriesChange}
            >

              <option value="">
                Filter by Series
              </option>

              {series.map((item) => (

                <option
                  key={item.id}
                  value={item.slug}
                >
                  {item.name}
                </option>

              ))}

            </select>

          </div>

        )}

      </div>


      {/* MODELS GRID */}
      <div className="brand-grid">

        {models.map((model) => (

          <DeviceCard
            key={model.id}
            item={model}
            link={`/sell/${category}/${brand}/${model.slug}`}
          />

        ))}

      </div>

    </section>

  );

};

export default ModelListing;