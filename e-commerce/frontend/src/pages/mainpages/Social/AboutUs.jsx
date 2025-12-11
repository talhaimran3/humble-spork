import "../../../styles/AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about-us">
      <div className="about-hero">
        <h1>About Us</h1>
        <p>Your trusted partner for premium electronics</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            We are passionate about bringing you the latest and greatest in
            electronics technology. From cutting-edge gadgets to reliable
            everyday devices, we carefully select each product to ensure quality
            and value.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            To make premium electronics accessible to everyone while providing
            exceptional customer service and support.
          </p>
        </div>

        <div className="about-section">
          <h2>Why Choose Us?</h2>
          <div className="features">
            <div className="feature">
              <h3>Quality Products</h3>
              <p>Carefully curated selection of premium electronics</p>
            </div>
            <div className="feature">
              <h3>Fast Shipping</h3>
              <p>Quick and reliable delivery to your doorstep</p>
            </div>
            <div className="feature">
              <h3>Support</h3>
              <p>Dedicated customer service team</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
