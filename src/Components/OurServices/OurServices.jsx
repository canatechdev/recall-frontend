import React, { useEffect, useState, useRef } from "react";
import "./OurServices.css";
import { Link } from "react-router-dom";import deviceIllustration from "../../assets/OurServices_Images/device-illustration.png";
import { getServiceCategories } from "../../api/services";
import { IMAGE_BASE } from "../../config";

import stepDevice from "../../assets/OurServices_Images/select-device.png";
import stepQuote from "../../assets/OurServices_Images/get-quote.png";
import stepPickup from "../../assets/OurServices_Images/pickup.png";
import stepPayment from "../../assets/OurServices_Images/payment.png";
const OurServices = () => {

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const containerRef = useRef(null);

  useEffect(() => {

    const fetchServices = async () => {

      try {

        const res = await getServiceCategories();

        if (Array.isArray(res)) {
          setServices(res);
        } else {
          setServices([]);
        }

      } catch (err) {

        console.error(err);
        setError(true);

      } finally {

        setLoading(false);

      }

    };

    fetchServices();

  }, []);

  const scrollServices = (direction) => {

    const container = containerRef.current;

    if (!container) return;

    const scrollAmount = 320;

    container.scrollBy({
      left: direction * scrollAmount,
      behavior: "smooth",
    });

  };

  if (loading) return <p style={{ padding: "20px" }}>Loading services...</p>;
  if (error) return <p style={{ padding: "20px" }}>Failed to load services</p>;

  return (

    <section className="services-wrapper">

  <div className="container">

    {/* HERO SECTION */}
    <div className="services-hero">

      {/* LEFT TEXT */}
      <div className="services-text">

     <h2 className="services-title">
  Turn Your <span className="old-devices">Old Devices</span> <br />
  Into <span className="highlight">Instant Cash</span>
</h2>

        <p className="services-subtitle">
          Sell your old gadgets at the best price. Fast quotes, secure
          payments, and convenient doorstep pickup.
        </p>

  

      </div>
<div className="services-process">

  <h2 className="process-heading">Our Simple Process</h2>

  <div className="services-steps"></div>
<div className="services-steps">
  

  <div className="step-box">
    <img src={stepDevice} alt="Select Device" />
    <h4>1. Select Device</h4>
    <p>Start by selecting your device.</p>
  </div>

  <div className="step-arrow">→</div>

  <div className="step-box">
    <img src={stepQuote} alt="Get Instant Quote" />
    <h4>2. Get Instant Quote</h4>
    <p>Answer a few quick questions.</p>
  </div>

  <div className="step-arrow">→</div>

  <div className="step-box">
    <img src={stepPickup} alt="Schedule Pickup" />
    <h4>3. Schedule Pickup</h4>
    <p>Pick a convenient pickup time.</p>
  </div>

  <div className="step-arrow">→</div>

  <div className="step-box">
    <img src={stepPayment} alt="Instant Payment" />
    <h4>4. Instant Payment</h4>
    <p>Receive payment quickly.</p>
  </div>
  </div>

</div>

    </div>

    {/* DEVICE CATEGORY TITLE */}
    <h3 className="device-title">
      Choose Your Device
    </h3>

    {/* SLIDER */}
    <div className="services-container" ref={containerRef}>
      {services.map((service, index) => (
        <Link
  to={`/sell/${service.slug}`}
          className="service-card"
          key={service.id || index}
        >

          <div className="service-square">
            <img
              src={`${IMAGE_BASE}/${service.url}`}
              alt={service.name}
            />
          </div>

          <p className="service-name">
            {service.name}
          </p>

        </Link>
      ))}
    </div>

  </div>

</section>
  );
};

export default OurServices;