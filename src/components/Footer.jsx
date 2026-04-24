import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src="https://www.safetyplus.co.uk/cdn/shop/files/logo_165x@2x.png?v=1744825641"
                alt="SafetyPlus Logo"
              />
              {/* Safety<span>Plus</span> */}
            </div>
            <p className="footer-tagline">
              Premium industrial safety products integrated with world-class
              certification training.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#free-course">Free Certification</a>
              </li>
              <li>
                <a href="#b2b">B2B Program</a>
              </li>
              <li>
                <a href="#">Track Order</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Categories</h4>
            <ul>
              <li>
                <a href="#">Head Protection</a>
              </li>
              <li>
                <a href="#">Hand Protection</a>
              </li>
              <li>
                <a href="#">Safety Footwear</a>
              </li>
              <li>
                <a href="#">Respiratory Gear</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Contact</h4>
            <ul>
              <li>support@safetyplus.com</li>
              <li>+44 (0) 123 456 7890</li>
              <li>
                Industrial Park, Sector 4<br />
                London, UK
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} SafetyPlus. All rights reserved.
          </p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
