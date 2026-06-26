import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5">
  <div className="container">
    <div className="row gy-4">

      {/* Brand */}
      <div className="col-lg-3 col-md-6">
        <h2 className="fw-bold">Sole<span className='text-danger'>Street</span></h2>
        <p className="text-secondary">
          Step Into Style With Premium Sneakers designed For Comfort,
          Performance, and Everyday Wear.
        </p>
      </div>

      {/* Quick Links */}
      <div className="col-lg-3 col-md-6">
        <h5 className="fw-semibold">Quick Links</h5>
        <ul className="list-unstyled">
          <li><a href="/" className="text-secondary text-decoration-none">Home</a></li>
          <li><a href="/products" className="text-secondary text-decoration-none">Shop</a></li>
          <li><a href="/cart" className="text-secondary text-decoration-none">Cart</a></li>
          <li><a href="/about" className="text-secondary text-decoration-none">About Us</a></li>
        </ul>
      </div>

      {/* Customer Support */}
      <div className="col-lg-3 col-md-6">
        <h5 className="fw-semibold">Customer Support</h5>
        <p className="mb-1 text-secondary">Email: support@solestreet.com</p>
        <p className="text-secondary">Phone: +91 9963636523</p>
      </div>

      {/* Social Media */}
      <div className="col-lg-3 col-md-6">
        <h5 className="fw-semibold">Follow Us</h5>
        <div className="d-flex flex-column gap-2">
          <a href="#" className="text-secondary text-decoration-none">Instagram</a>
          <a href="#" className="text-secondary text-decoration-none">Facebook</a>
          <a href="#" className="text-secondary text-decoration-none">Twitter</a>
        </div>
      </div>

    </div>
  </div>

  {/* Bottom */}
  <div className="text-center border-top border-secondary mt-4 py-3">
    <p className="mb-0 text-secondary">
      © 2025 SoleStreet || Designed And Developed By Ganesh
    </p>
  </div>
</footer>

  )
}

export default Footer