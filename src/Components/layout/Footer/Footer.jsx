import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* BRAND */}
                <div className="footer-brand">
<img 
   src="/Recello_logo.png" 
   alt="Recello Logo"
   className="footer-logo"
/>

                    <p className="follow">Follow us on</p>

                    <div className="social-icons">
                        <FaTwitter />
                        <FaFacebookF />
                        <FaInstagram />
                        <FaYoutube />
                    </div>
                </div>

                {/* SERVICES */}
                <div className="footer-col">
                    <h4>Services</h4>
                    <a>Sell Phone</a>
                    <a>Sell Television</a>
                    <a>Sell Smart Watch</a>
                    <a>Sell DSLR Camera</a>
                    <a>Repair Phone</a>
                    <a>Find New Phone</a>
                    <a>Recycle Phone</a>
                </div>

                {/* COMPANY */}
                <div className="footer-col">
                    <h4>Company</h4>
                    <a>About Us</a>
                    <a>Careers</a>
                    <a>Articles</a>
                    <a>Corporate Information</a>
                    <a>Become Recello Partner</a>
                </div>

                {/* SELL DEVICE */}
                <div className="footer-col">
                    <h4>Sell Device</h4>
                    <a>Mobile</a>
                    <a>Laptop</a>
                    <a>Tablet</a>
                </div>

                {/* HELP */}
                <div className="footer-col">
                    <h4>Help & Support</h4>
                    <a>FAQ</a>
                    <a>Contact Us</a>
                    <a>Warranty Policy</a>
                    <a>Refund Policy</a>
                </div>

                {/* MORE INFO */}
                <div className="footer-col">
                    <h4>More Info</h4>
                    <a>Terms & Conditions</a>
                    <a>Privacy Policy</a>
                    <a>Terms of Use</a>
                    <a>E-Waste Policy</a>
                    <a>Cookie Policy</a>
                    <a>What is Refurbished</a>
                    <a>Device Safety</a>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
