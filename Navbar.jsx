import React from 'react'
import './Navbar.css';
import { data, Link } from 'react-router';
import { loginStatus } from '../App';
import { useContext } from 'react';

const Navbar = () => {
  const [token, setToken] = useContext(loginStatus)
  return (
  <nav className="navbar navbar-expand-lg bg-body-danger sticky-top">
  <div className="container bg-body-danger">
    <Link className="navbar-brand" to="/"><strong>Sole<span className='text-danger'>Street</span></strong></Link>

    <button className="navbar-toggler bg-body-danger"type="button"data-bs-toggle="collapse"data-bs-target="#navbarNavDropdown"aria-controls="navbarNavDropdown"aria-expanded="false"aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>

    <div className="collapse navbar-collapse bg-body-danger " id="navbarNavDropdown">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/about">About</Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/allproducts">All Products</Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/contact">Contact</Link>
        </li>
        
        <li className="nav-item">
          <Link className="nav-link" to="/cart">Cart</Link>
        </li>

        {/* <Link className="nav-link ms-5 hii" to="/login"><strong>Login</strong></Link> */}
        {token.status && <li className="nav-item"><Link className='ms-lg-5 btn-btn-danger' to={'/login'} onClick={() => setToken({status: false, data: ''})}>Logout</Link></li>}
        {!token.status && <li className="nav-item"><Link className='ms-lg-5 btn-btn-danger' to="/login">Login</Link></li>}
        
        {/* <li className="nav-item dropdown">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Dropdown link
          </a>

          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">Action</a></li>
            <li><a className="dropdown-item" href="#">Another action</a></li>
            <li><a className="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li> */}
      </ul>
    </div>
  </div>
</nav>


  )
}

export default Navbar