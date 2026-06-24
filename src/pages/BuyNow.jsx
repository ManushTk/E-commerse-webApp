import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCreditCard,
  FiMapPin,
  FiShoppingBag,
  FiCheckCircle,
} from "react-icons/fi";
import api from "../services/api";
import AddLoading from "../components/AddLoading";

const BuyNow = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const getProduct = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/${id}`);

      setProduct(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, [id]);

  if (loading) {
    return <AddLoading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-100 py-10 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-2xl hover:bg-blue-600 transition duration-300 shadow-lg"
        >
          <FiArrowLeft />
          Back
        </button>

        {/* Main Section */}
        <div className="mt-10 grid lg:grid-cols-2 gap-10 items-center">
          {/* LEFT SIDE */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden p-8 border border-blue-100">
            {/* Product Image */}
            <div className="overflow-hidden rounded-3xl bg-slate-100">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-[500px] object-contain hover:scale-105 transition duration-700"
              />
            </div>

            {/* Product Info */}
            <div className="mt-8">
              <div className="flex items-center justify-between">
                <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold capitalize">
                  {product.category}
                </span>

                <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold">
                  In Stock
                </span>
              </div>

              <h1 className="text-4xl font-bold text-gray-800 mt-5">
                {product.title}
              </h1>

              <p className="text-gray-500 mt-5 leading-relaxed text-lg">
                {product.description}
              </p>

              {/* Price */}
              <div className="flex items-center gap-5 mt-6">
                <h2 className="text-5xl font-extrabold text-blue-600">
                  ${product.price}
                </h2>

                <div className="bg-red-100 text-red-500 px-4 py-2 rounded-full font-semibold">
                  {product.discountPercentage}% OFF
                </div>
              </div>

              {/* Brand */}
              <div className="mt-6 flex flex-wrap gap-6">
                <div>
                  <p className="text-gray-500 text-sm">Brand</p>

                  <h3 className="font-bold text-lg text-gray-800">
                    {product.brand}
                  </h3>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Rating</p>

                  <h3 className="font-bold text-lg text-yellow-500">
                    ⭐ {product.rating}
                  </h3>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Stock</p>

                  <h3 className="font-bold text-lg text-green-600">
                    {product.stock}
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-blue-100">
            {/* Header */}
            <div className="flex items-center gap-4 mb-10">
              <div className="bg-blue-100 p-4 rounded-2xl">
                <FiShoppingBag className="text-3xl text-blue-600" />
              </div>

              <div>
                <h2 className="text-4xl font-bold text-gray-800">
                  Secure Checkout
                </h2>

                <p className="text-gray-500 mt-1">
                  Complete your order safely
                </p>
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <label className="block text-gray-700 font-semibold mb-4 text-lg">
                Quantity
              </label>

              <div className="flex items-center gap-5">
                <button
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                  className="w-14 h-14 rounded-2xl bg-gray-100 hover:bg-blue-100 text-3xl font-bold transition"
                >
                  -
                </button>

                <span className="text-3xl font-bold w-12 text-center">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-14 h-14 rounded-2xl bg-gray-100 hover:bg-blue-100 text-3xl font-bold transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Address */}
            <div className="mb-8">
              <label className="block text-gray-700 font-semibold mb-4 text-lg">
                Delivery Address
              </label>

              <div className="flex items-center gap-4 border-2 border-gray-200 rounded-2xl px-5 py-4 focus-within:border-blue-500 transition">
                <FiMapPin className="text-2xl text-blue-600" />

                <input
                  type="text"
                  placeholder="Enter your full address"
                  className="w-full outline-none text-lg"
                />
              </div>
            </div>

            {/* Payment */}
            <div className="mb-8">
              <label className="block text-gray-700 font-semibold mb-4 text-lg">
                Payment Method
              </label>

              <div className="flex items-center gap-4 border-2 border-gray-200 rounded-2xl px-5 py-4">
                <FiCreditCard className="text-2xl text-blue-600" />

                <select className="w-full outline-none text-lg bg-transparent">
                  <option>Credit Card</option>
                  <option>Debit Card</option>
                  <option>UPI Payment</option>
                  <option>Cash on Delivery</option>
                </select>
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-slate-50 rounded-3xl p-6 mb-8 border border-slate-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-5">
                Order Summary
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between text-gray-600 text-lg">
                  <span>Product Price</span>

                  <span>${product.price}</span>
                </div>

                <div className="flex justify-between text-gray-600 text-lg">
                  <span>Quantity</span>

                  <span>{quantity}</span>
                </div>

                <div className="flex justify-between text-gray-600 text-lg">
                  <span>Shipping</span>

                  <span className="text-green-600 font-semibold">Free</span>
                </div>

                <div className="flex justify-between text-gray-600 text-lg">
                  <span>Discount</span>

                  <span className="text-red-500">
                    -{product.discountPercentage}%
                  </span>
                </div>
              </div>

              <div className="border-t mt-6 pt-6 flex justify-between items-center">
                <span className="text-3xl font-bold text-gray-800">
                  Total
                </span>

                <span className="text-4xl font-extrabold text-blue-600">
                  $
                  {(
                    product.price *
                    quantity *
                    (1 - product.discountPercentage / 100)
                  ).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Confirm Button */}
            <button className="w-full bg-black hover:bg-blue-600 text-white py-5 rounded-2xl text-xl font-bold shadow-2xl hover:scale-[1.02] transition duration-300">
              Confirm Purchase
            </button>

            {/* Features */}
            <div className="mt-8 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-gray-600">
                <FiCheckCircle className="text-green-500 text-xl" />

                <span>100% Secure Payment</span>
              </div>

              <div className="flex items-center gap-3 text-gray-600">
                <FiCheckCircle className="text-green-500 text-xl" />

                <span>Fast Delivery Available</span>
              </div>

              <div className="flex items-center gap-3 text-gray-600">
                <FiCheckCircle className="text-green-500 text-xl" />

                <span>Premium Quality Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyNow;