import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import AddLoading from "../components/AddLoading";
import axios from "axios";

const ProductsDetail = () => {
  const [product, setProduct] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isCart, setIsCart] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  const getdata = async () => {
    try {
      const res = await api.get(`/${id}`);
      const productData = res.data;

      setProduct(productData);

      // CHECK IF PRODUCT ALREADY IN WISHLIST
      const wishlistRes = await axios.get("http://localhost:3008/wishlist");
      const alreadyExists = wishlistRes.data.find(
        (item) => item.productId === productData.id,
      );
      if (alreadyExists) {
        setIsWishlisted(true);
      }

      // CHECK IF PRODUCT ALREADY IN WISHLIST
      const cartRes = await axios.get("http://localhost:3008/cart");
      const dataAlreadyInCart = cartRes.data.find((item) => {
        return item.productId === productData.id;
      });
      if (dataAlreadyInCart) {
        setIsCart(true);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const wishlistProduct = {
    productId: product.id,
    title: product.title,
    price: product.price,
    description: product.description,
    thumbnail: product.thumbnail,
    category: product.category,
    brand: product.brand,
  };
  // ADD TO WISHLIST
  const addToWishlist = async () => {
    try {
      await axios.post("http://localhost:3008/wishlist", wishlistProduct);

      setIsWishlisted(true);

      alert("Added to wishlist");
    } catch (error) {
      console.log(error);
    }
  };

  //Add to cart
  const addToCart = async (id) => {
    try {
      await axios.post("http://localhost:3008/cart", wishlistProduct);
      alert("Added to cart successfully...");
    } catch (err) {
      console.log("something vent wrong", err);
    }
  };

  useEffect(() => {
    getdata();
  }, []);

  if (isLoading) {
    return <AddLoading />;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-5">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800 transition duration-300"
        >
          ← Back
        </button>

        {/* Product Image */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden grid md:grid-cols-2 gap-10 p-8">
          {/* Left Side */}
          <div className="flex justify-center items-center">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full max-w-md h-[400px] object-contain hover:scale-105 transition duration-500"
            />
          </div>

          {/* Right Side */}
          <div className="flex flex-col justify-center">
            <span className="bg-black text-white px-4 py-1 rounded-full w-fit text-sm mb-4 capitalize">
              {product.category}
            </span>

            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {product.title}
            </h1>

            <p className="text-gray-600 text-lg mb-5">{product.description}</p>

            <div className="flex items-center gap-4 mb-4">
              <span className="text-3xl font-bold text-green-600">
                ${product.price}
              </span>

              <span className="bg-red-100 text-red-500 px-3 py-1 rounded-full text-sm font-semibold">
                {product.discountPercentage}% OFF
              </span>
            </div>

            <div className="flex items-center gap-6 mb-5">
              <p className="text-yellow-500 font-semibold">
                ⭐ {product.rating}
              </p>

              <p className="text-gray-700">
                Stock:
                <span className="font-semibold text-green-600 ml-1">
                  {product.stock}
                </span>
              </p>
            </div>

            <div className="mb-5">
              <p className="text-gray-700">
                Brand:
                <span className="font-semibold ml-1">{product.brand}</span>
              </p>

              <p className="text-gray-700 mt-2">
                Availability:
                <span className="text-green-600 font-semibold ml-1">
                  {product.availabilityStatus}
                </span>
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-5">
              {!isCart && (
                <button
                  onClick={addToCart}
                  className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition duration-300"
                >
                  Add to Cart
                </button>
              )}

              {!isWishlisted && (
                <button
                  onClick={addToWishlist}
                  className="border border-black px-6 py-3 rounded-xl hover:bg-black hover:text-white transition duration-300"
                >
                  Add to Wishlist
                </button>
              )}
              <Link to={"buynow"}>
                <button className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition duration-300">
                  Buy Now
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Extra Images */}
        <div className="flex gap-4 mt-8 overflow-x-auto pb-3">
          {product.images?.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              className="w-32 h-32 object-cover rounded-2xl shadow-md hover:scale-105 transition duration-300 cursor-pointer"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsDetail;
