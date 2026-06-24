import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FiHeart,
  FiShoppingCart,
  FiGrid,
  FiHome,
  FiSearch,
} from "react-icons/fi";

const NavBar = () => {
  const [cartItemCount, setCartItemCount] = useState([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchRef = useRef();
  const navigate=useNavigate()

  // CART COUNT
  const getData = async () => {
    try {
      const res = await axios.get("http://localhost:3008/cart");
      const dataCount = res.data.length;
      setCartItemCount(dataCount);
    } catch (err) {
      console.log("something went wrong..", err);
    }
  };

  // SEARCH API
  const fetchProducts = async (searchText) => {
    const res = await fetch(
      `https://dummyjson.com/products/search?q=${searchText}`
    );

    const data = await res.json();

    setResults(data.products);
  };

  useEffect(() => {
    getData();
  }, []);

  // SEARCH EFFECT
  useEffect(() => {
    if (query.trim().length > 0) {
      fetchProducts(query);
    } else {
      setResults([]);
    }
  }, [query]);

  // CLICK OUTSIDE => CLOSE SEARCH RESULT
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setResults([]);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

 return (
  <nav className="sticky top-0 z-50 border-b border-white/10 bg-white/80 backdrop-blur-lg shadow-sm">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
      {/* Logo */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-wide text-gray-900">
          Shop<span className="text-indigo-600">Sphere</span>
        </h1>
      </div>

      {/* SEARCH BOX */}
      <div className="relative w-[320px]" ref={searchRef}>
        <div className="flex items-center bg-white border rounded-full px-4 py-2 shadow-sm">
          <FiSearch className="text-gray-500 text-lg" />

          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full outline-none px-3 bg-transparent"
          />
        </div>

        {/* SEARCH RESULTS */}
        {results.length > 0 && (
          <div className="absolute top-14 left-0 w-full bg-white shadow-2xl rounded-2xl max-h-[400px] overflow-y-auto p-3 z-50">
            {results.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.category}/${product.id}`}
                onClick={() => {
                  setResults([]);
                  setQuery("");
                }}
              >
                <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-100 transition duration-200">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-16 h-16 object-contain rounded-lg bg-slate-100"
                  />

                  <div>
                    <h3 className="font-semibold text-gray-800 line-clamp-1">
                      {product.title}
                    </h3>

                    <p className="text-sm text-gray-500 line-clamp-1">
                      {product.description}
                    </p>

                    <p className="text-green-600 font-bold mt-1">
                      ${product.price}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-3">
        <Link
          to="home"
          className="group flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-300 hover:bg-indigo-600 hover:text-white"
        >
          <FiHome className="text-lg transition-transform duration-300 group-hover:scale-110" />
          Home
        </Link>

        <Link
          to="categories"
          className="group flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-300 hover:bg-indigo-600 hover:text-white"
        >
          <FiGrid className="text-lg transition-transform duration-300 group-hover:scale-110" />
          Categories
        </Link>

        <Link
          to="wishlist"
          className="group flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-300 hover:bg-blue-500 hover:text-white"
        >
          <FiHeart className="text-lg transition-transform duration-300 group-hover:scale-110" />
          Wishlist
        </Link>

        <Link
          to="cart"
          className="relative group flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-indigo-600"
        >
          <FiShoppingCart className="text-lg" />
          Cart

          {/* Cart Count */}
          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
            {cartItemCount}
          </span>
        </Link>

        {/* LOGOUT BUTTON */}
        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/");
          }}
          className="group flex items-center gap-2 rounded-full border border-red-500 px-5 py-2.5 text-sm font-semibold text-red-500 transition-all duration-300 hover:bg-red-500 hover:text-white"
        >
          Logout
        </button>
      </div>
    </div>
  </nav>
);
};

export default NavBar;