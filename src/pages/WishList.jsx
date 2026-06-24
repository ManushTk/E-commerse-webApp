import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AddLoading from "../components/AddLoading";
import axios from "axios";

const WishList = () => {
  const [wishlistData, setWishlistData] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const getdata = async () => {
    try {
      setLoading(true);

      const res = await axios.get("http://localhost:3008/wishlist");

      setWishlistData(res.data);
    } catch (error) {
      console.log("Error fetching wishlist data:", error);
    } finally {
      setLoading(false);
    }
  };

  // REMOVE FROM WISHLIST
  const removeWishlist = async (id) => {
    try {
      await axios.delete(`http://localhost:3008/wishlist/${id}`);

      setWishlistData((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getdata();
  }, []);

  if (loading) {
    return <AddLoading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-pink-50 px-5 py-10">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-800">
          ❤️ My Wishlist
        </h1>

        <p className="text-gray-500 mt-3 text-lg">
          Save your favorite products for later
        </p>
      </div>

      {/* Empty Wishlist */}
      {!wishlistData.length ? (
        <div className="flex flex-col items-center justify-center py-24 bg-white rounded-3xl shadow-xl">
          <h2 className="text-3xl font-bold text-gray-700">
            Your Wishlist is Empty
          </h2>

          <p className="text-gray-500 mt-3">Add products to your wishlist</p>

          <button
            onClick={() => navigate("/categories")}
            className="mt-8 bg-black text-white px-8 py-3 rounded-2xl hover:bg-pink-500 transition duration-300"
          >
            Explore Products
          </button>
        </div>
      ) : (
        <>
          {/* Wishlist Items */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Side */}
            <div className="lg:col-span-2 space-y-6">
              {wishlistData.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl shadow-xl p-5 flex flex-col md:flex-row gap-6 hover:shadow-2xl transition duration-300"
                >
                  {/* Image */}
                  <div className="bg-slate-100 rounded-2xl p-4 flex items-center justify-center">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-52 h-52 object-contain"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="bg-pink-100 text-pink-600 px-4 py-1 rounded-full text-sm font-semibold capitalize">
                        {item.category}
                      </span>

                      <h2 className="text-2xl font-bold text-gray-800 mt-4">
                        {item.title}
                      </h2>

                      <p className="text-gray-500 mt-3">
                        {item.description?.slice(0, 100)}...
                      </p>
                    </div>

                    {/* Bottom */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-6 gap-5">
                      <div>
                        <h3 className="text-3xl font-extrabold text-green-600">
                          ${item.price}
                        </h3>

                        <p className="text-yellow-500 font-semibold mt-1">
                          ⭐ {item.rating}
                        </p>
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-3">
                        {/* VIEW PRODUCT */}
                        <button
                          onClick={() =>
                            navigate(
                              `/products/${item.category}/${item.productId}`,
                            )
                          }
                          className="bg-black text-white px-5 py-3 rounded-2xl hover:bg-pink-500 transition duration-300"
                        >
                          View Product
                        </button>

                        {/* REMOVE */}
                        <button
                          onClick={() => removeWishlist(item.id)}
                          className="border border-red-500 text-red-500 px-5 py-3 rounded-2xl hover:bg-red-500 hover:text-white transition duration-300"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side Summary */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 h-fit sticky top-24">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">
                Wishlist Summary
              </h2>

              <div className="space-y-5">
                <div className="flex justify-between text-gray-600 text-lg">
                  <span>Total Items</span>

                  <span>{wishlistData.length}</span>
                </div>

                <div className="flex justify-between text-gray-600 text-lg">
                  <span>Favorite Category</span>

                  <span className="text-blue-500 font-semibold">Premium</span>
                </div>

                <div className="border-t pt-5 flex justify-between items-center">
                  <span className="text-2xl font-bold text-gray-800">
                    Estimated Total
                  </span>

                  <span className="text-4xl font-extrabold text-blue-500">
                    $
                    {wishlistData
                      .reduce((acc, item) => acc + item.price, 0)
                      .toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Explore Button */}
              <button
                onClick={() => navigate("/categories")}
                className="w-full mt-8 bg-black hover:bg-blue-500 text-white py-4 rounded-2xl text-lg font-bold transition duration-300 hover:scale-[1.02]"
              >
                Explore More
              </button>

              {/* Features */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  ❤️ Save Favorite Products
                </div>

                <div className="flex items-center gap-3 text-gray-600">
                  🔥 Trending Collections
                </div>

                <div className="flex items-center gap-3 text-gray-600">
                  ⭐ Premium Shopping Experience
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default WishList;
