import "./About.css";

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">

        <h1 className="about-title">About Us</h1>

        <p className="about-intro">
          We are a premium sneaker store dedicated to bringing you the latest
          and most iconic footwear from top global brands. Our goal is simple —
          deliver style, comfort, and authenticity in every step.
        </p>

        <div className="about-content">

          <div className="about-text">
            <h2 className="text-center">Who We Are</h2>
            <p className="text-center">
              Founded by sneaker enthusiasts, our store was built for people
              who value quality, design, and performance. From everyday casual
              sneakers to high-performance sports footwear, we carefully curate
              every collection.
            </p>

            <h2 className="text-center">What We Offer</h2>
            <ul className="text-center">
              <p>Authentic sneakers from trusted brands</p>
              <p>Latest releases and trending styles</p>
              <p>Comfort-focused designs for daily wear</p>
              <p>Reliable customer support</p>
              {/* <li>Authentic sneakers from trusted brands</li>
              <li>Latest releases and trending styles</li>
              <li>Comfort-focused designs for daily wear</li>
              <li>Reliable customer support</li> */}
            </ul>
          </div>

          <div className="about-image">
            <img src="https://www.indidha.com/cdn/shop/articles/saree-with-sports-shoes-redefining-modern-style-and-comfort-5510888.webp?v=1757314851" alt="Sneaker Store"/>
          </div>

        </div>

        <div className="about-mission">
          <h2>Our Mission</h2>
          <p>
            To create a Seamless Sneaker shopping experience by combining
            premium products, transparent pricing, and a passion for streetwear
            culture.
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;
