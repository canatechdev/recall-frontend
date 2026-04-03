import React from "react";
import { Link } from "react-router-dom";
import { IMAGE_BASE } from "../../../config";
import "./DeviceCard.css";

const DeviceCard = ({ item, link }) => {

  const image =
    item?.url ||
    item?.image ||
    item?.images?.[0]?.url ||
    "fallback-brand.png";

  return (

    <Link to={link} className="device-card">

      {/* IMAGE SECTION */}
      <div className="device-card-image">
        <img
          src={`${IMAGE_BASE}/${image}`}
          alt={item?.name || "Device"}
          loading="lazy"
        />
      </div>

      {/* NAME SECTION */}
      <div className="device-card-name">
        <span>{item?.name}</span>
      </div>

    </Link>

  );
};

export default DeviceCard;