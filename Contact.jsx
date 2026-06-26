import "./Contact.css";
import SendEnquiry from "./SendEnquiry";

const Contact = () => {
  return (
    <section className="Contact">
      {/* HEADER */}
      <div className="Contact-header">
        <h1>Contact Us</h1>
        <p>We are here to help you with orders, products, and any questions you may have about our sneaker collections.</p>
      </div>

      <div className="Contact-wrapper">

        {/* CONTACT INFO */}
        <div className="Contact-info">
          <h2 className="text-center">Get in Touch</h2>
          <p className="text-center">Whether you need assistance with an order, product details, or general inquiries, our support team is ready to help.</p>

          <div className="Contact-cards">
            <div className="Contact-card">
              <h4>Email</h4>
              <p>support@sneakerstore.com</p>
            </div>

            <div className="Contact-card">
              <h4>Phone</h4>
              <p>+91 9963636523</p>
            </div>

            <div className="Contact-card">
              <h4>Location</h4>
              <p>Hyderabad, India</p>
            </div>

            <div className="Contact-card">
              <h4>Working Hours</h4>
              <p>Mon – Sat, 10:00 AM – 7:00 PM</p>
            </div>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="Contact-form">
          <h2>Send a Message</h2>

          <SendEnquiry/>
        </div>

      </div>
    </section>
  );
};

export default Contact;
