import React from "react";
import Products from "./Products";


// function ProductGrid({ products }) {
// return (
// <div className="product-grid">
// {products.map((p) => (
// <div className="product-card" key={p.id}>
// <img src={p.thumbnail} alt={p.title} className="product-img" />


// <div className="product-body">
// <h3 className="product-title">{p.title}</h3>
// <p className="product-brand">{p.brand}</p>
// <p className="product-desc">{p.description.slice(0, 80)}...</p>


// <div className="product-meta">
// <span className="price">${p.price}</span>
// <span className="rating">⭐ {p.rating}</span>
// </div>


// <p className={`stock ${p.stock < 10 ? "low" : "in"}`}>
// {p.stock < 10 ? "Low Stock" : "In Stock"}
// </p>


// <button className="btn">Add to Cart</button>
// </div>
// </div>
// ))}
// </div>
// );
// }

const Product = (props) =>{
    return (
<div class="product-card">
    <img src="https://static0.topspeedimages.com/wordpress/wp-content/uploads/2024/01/rolls-royce-la-rose-noire-droptail-5.jpg?q=50&fit=contain&w=1920&h=1080&dpr=1.5" alt="Car Image" class="car-img"/>

    <div class="product-info">
        <h2 class="product-name">{props.product.id}</h2>
        <p class="product-brand">{props.product.title}</p>

        <div class="product-specs">
            <span> {props.product.category}</span>
            <span> {props.product.brand}</span>
            <span> {props.product.stock}</span>
            <span> {props.product.rating}</span>
        </div>

        <div class="product-footer">
            <div class="price">
                ₹ {props.product.price} <span></span>
            </div>
            <button class="rent-btn">Buy Now</button>
        </div>
     </div>
    </div>
    
    )
}
export default Product