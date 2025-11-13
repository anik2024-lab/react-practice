import { IoBagHandleSharp } from "react-icons/io5";
import { FaStar } from "react-icons/fa";
import "../styles/productCart.css";
import { CiSearch } from "react-icons/ci";

function Product({ productData, searchOnBrandBase, activeBrand }) {
  const brands = ["All products", "Nike", "Adidas", "Puma", "Vans"];

  return (
    <div className="container">
      <h3>Recommended</h3>

      <div className="buttons">
        {brands.map((b, i) => {
          return (
            <button
              key={i}
              onClick={() => searchOnBrandBase(b)}
              className={activeBrand === b ? "active" : ""}
            >
              {b}
            </button>
          );
        })}
      </div>

      <div className="cart-container">
        {productData.length == 0 ? (
          <div className="noProductFound">
            No product found <CiSearch />
          </div>
        ) : (
          productData.map((p) => (
            <div className="cart" key={p.id}>
              <div className="productImg">
                <img src={p.imgSrc} alt={p.name} />
              </div>
              <div className="cart-content">
                <p className="productTitle">{p.name}</p>

                <div className="rating-review">
                  <div className="rating">
                    {[...Array(4)].map((_, i) => (
                      <FaStar className="rating-star" key={i} />
                    ))}
                  </div>
                  <div className="review">{p.review}</div>
                </div>

                <div className="prices">
                  <div className="price">
                    <del className="originalPrice">${p.price}</del>
                    <p className="sellPrice">${p.sellPrice}</p>
                  </div>
                  <IoBagHandleSharp />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Product;
