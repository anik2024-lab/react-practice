import { CiHeart } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { IoBagHandleSharp } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import "../styles/navbar.css";
import "../styles/containerQuery.css";
import { useState } from "react";

function Navbar({ searchFunc }) {
  const [query, setQuery] = useState("");
  return (
    <div className="container">
      <nav>
        <div className="navLogo">
          <IoBagHandleSharp />
        </div>
        <div className="searchInput">
          <input
            id="search"
            type="text"
            placeholder="Search your product"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button
            onClick={() => {
              searchFunc(query);
            }}
            className="searchBtn"
          >
            <CiSearch />
          </button>
        </div>
        <div className="navbarRight">
          <CiHeart />
          <CiShoppingCart />
          <CiUser />
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
