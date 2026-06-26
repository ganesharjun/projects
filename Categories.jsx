import "./Categories.css";
import { Link } from "react-router-dom";

const Categories = () => {
  return (
    <section className="categories-section">
      <h2 className="categories-title">
        Explore by <span>Category</span>
      </h2>

      <div className="categories-slider">

        <div className="category-card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi_v-UI4c8QwcI4IHIs5dWKaaavctRWG_Xaw&s"
            alt="Men's"
          />
          <h4>Men's</h4>
          <p>Stylish Sneakers For Everyday</p>
          <Link to="/allproducts">
            <button>Explore Now</button>
          </Link>
        </div>

        <div className="category-card">
          <img
            src="https://static.nike.com/a/images/f_auto/dpr_3.0,cs_srgb/w_363,c_limit/578c6c76-e35c-41d9-80d8-9f2b11f3210f/6-outfit-ideas-for-socks-with-sandals.jpg"
            alt="Women's"
          />
          <h4>Women's</h4>
          <p>Where Comfort Meets Fashion</p>
          <Link to="/allproducts">
            <button>Explore Now</button>
          </Link>
        </div>

        <div className="category-card">
          <img
            src="https://media.fashionnetwork.com/cdn-cgi/image/fit=contain,width=1000,height=1000,format=auto/m/c6bd/106e/3d28/533b/b027/fe39/f715/57d9/777e/5bc9/5bc9.jpg"
            alt="Sports"
          />
          <h4>Sports</h4>
          <p>Performance-Driven Sneakers</p>
          <Link to="/allproducts">
            <button>Explore Now</button>
          </Link>
        </div>

        <div className="category-card">
          <img
            src="https://cdnimg.dreampairs.com/dreampairshoes/image/article/20220830_88/sdfn2415w-womens-sneakers-with-shorts-feature-01.jpg"
            alt="Casual"
          />
          <h4>Casual</h4>
          <p>Everyday Comfort And Street Style</p>
          <Link to="/allproducts">
            <button>Explore Now</button>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Categories;
