import axios from "axios";
import "./AllProducts.css";
import { Link } from "react-router";
import { useState, useEffect } from "react";

const AllProducts = ({
  category = "all",       
  brand = "all",
  sort = "default",
  onCategoryChange,
  onBrandChange,
  onSortChange,
}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,setError] = useState(null)

  useEffect(() =>{
    axios.get(`http://localhost:5000/products`)
    .then((res)=>{
      setLoading(false)
      setProducts(res.data)
  })
    .catch((err)=>{
      setLoading(false)
      setError(err.message)
    })
  }, [])
    // {
    //   name: "Nike Air Jordan 1",
    //   brand: "Nike",
    //   category: "mens",
    //   price: 12999,
    //   image: "https://static.nike.com/a/images/f_auto,cs_srgb/w_1920,c_limit/89c121fc-3d07-4de0-aef6-bcc9c2764a2c/air-jordan-1-2022-lost-and-found-chicago-the-inspiration-behind-the-design.jpg"
    // },
    // {
    //   name: "Adidas Ultraboost",
    //   brand: "Adidas",
    //   category: "sports",
    //   price: 10999,
    //   image: "data:image/jpeg;base64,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",
    // },
    // {
    //   name: "Puma RS-X",
    //   brand: "Puma",
    //   category: "casual",
    //   price: 8999,
    //   image: "data:image/jpeg;base64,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",
    // },
    // {
    //   name: "New Balance 574",
    //   brand: "New Balance",
    //   category: "casual",
    //   price: 8499,
    //   image: "data:image/jpeg;base64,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",
    // },
    // {
    //   name: "Adidas Stan Smith",
    //   brand: "Adidas",
    //   category: "womens",
    //   price: 7999,
    //   image: "/assets/products/stansmith.jpg",
    // },
  // ];

  let filteredProducts = products;

  if (category !== "all") {
    filteredProducts = filteredProducts.filter(
      (item) => item.category === category
    );
  }

  if (brand !== "all") {
    filteredProducts = filteredProducts.filter(
      (item) => item.brand === brand
    );
  }

  if (sort === "low-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  return (
   <section className="AllProducts">
  <h2 className="AllProducts-title">Our Sneakers</h2>

  {/* FILTER BAR */}
  <div className="AllProducts-filterBar">
    <div className="filterItem">
      <label>Category</label>
      <select>
        <option>All</option>
        <option>Mens</option>
        <option>Womens</option>
        <option>Sports</option>
        <option>Casual</option>
      </select>
    </div>

    <div className="filterItem">
      <label>Brand</label>
      <select>
        <option>All</option>
        <option>Nike</option>
        <option>Adidas</option>
        <option>Puma</option>
        <option>New Balance</option>
      </select>
    </div>

    <div className="filterItem">
      <label>Sort</label>
      <select>
        <option>Default</option>
        <option>Low → High</option>
        <option>High → Low</option>
      </select>
    </div>
  </div>

  {loading && <p className="text-center"><span className="spinner-border fs-6 text-primary"></span></p>}
  {error && <p className="text-center"><span className="text-danger">{error}</span></p>}

  {/* PRODUCTS GRID */}
  <div className="AllProducts-grid">
    {filteredProducts.map((product) => (
      <div key={product.name} className="AllProducts-card">
        <img src={product.image} alt={product.name} />

        <div className="AllProducts-info">
          <h3 className="text-success">{product.name}</h3>
          <p className="AllProducts-brand" style={{ color: "fuchsia" }}>
            {product.brand}
          </p>
          <p className="AllProducts-price text-primary">
            ₹{product.price}
          </p>

          <Link to={`/productdetails`}>
            <button className="w-100">Know More</button>
          </Link>
        </div>
      </div>
    ))}
  </div>
</section>

  );
};

export default AllProducts;
