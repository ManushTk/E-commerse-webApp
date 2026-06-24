import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-slate-100">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?q=80&w=1920&auto=format&fit=crop')",
        }}
      ></div>

      {/* Blue Glow Effects */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-300/20 rounded-full blur-3xl animate-pulse"></div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center px-5 md:px-16 py-16">
        <div className="max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-block mb-6">
              <span className="bg-blue-100 border border-blue-300 text-blue-700 px-6 py-2 rounded-full text-sm tracking-widest uppercase backdrop-blur-md shadow-md">
                Modern Shopping Experience
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-slate-900 text-5xl md:text-7xl font-extrabold leading-tight">
              Discover
              <span className="text-blue-600"> Premium</span>
              <br />
              Lifestyle Products
            </h1>

            {/* Description */}
            <p className="text-slate-600 text-lg md:text-xl mt-8 leading-relaxed max-w-2xl">
              Explore elegant furniture, luxury fragrances, fresh groceries, and
              premium beauty collections designed to elevate your lifestyle with
              quality and style.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-5 mt-10">
              <button
                onClick={() => navigate("/categories")}
                className="bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-2xl text-white font-semibold shadow-2xl hover:scale-110 transition duration-300"
              >
                Explore Categories
              </button>

              <button
                onClick={() => navigate("/wishlist")}
                className="border border-slate-300 bg-white text-slate-800 px-8 py-4 rounded-2xl hover:bg-slate-900 hover:text-white transition duration-300 hover:scale-110 shadow-lg"
              >
                Wishlist
              </button>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-10 mt-14">
              <div>
                <h2 className="text-4xl font-bold text-blue-600">200+</h2>
                <p className="text-slate-500 mt-2">Premium Products</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold text-cyan-600">50+</h2>
                <p className="text-slate-500 mt-2">Top Categories</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold text-slate-900">10K+</h2>
                <p className="text-slate-500 mt-2">Happy Customers</p>
              </div>
            </div>
          </div>

          {/* Right Side Cards */}
          <div className="grid grid-cols-2 gap-6">
            {/* Furniture */}
            <div className="bg-white/70 backdrop-blur-xl border border-white rounded-3xl overflow-hidden hover:-translate-y-3 transition duration-500 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop"
                alt=""
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <h2 className="text-slate-900 text-2xl font-bold">Furniture</h2>

                <p className="text-slate-600 mt-2">Modern & elegant designs</p>
              </div>
            </div>

            {/* Beauty */}
            <div className="bg-white/70 backdrop-blur-xl border border-white rounded-3xl overflow-hidden hover:-translate-y-3 transition duration-500 shadow-2xl mt-10">
              <img
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop"
                alt=""
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <h2 className="text-slate-900 text-2xl font-bold">Beauty</h2>

                <p className="text-slate-600 mt-2">Premium beauty essentials</p>
              </div>
            </div>

            {/* Grocery */}
            <div className="bg-white/70 backdrop-blur-xl border border-white rounded-3xl overflow-hidden hover:-translate-y-3 transition duration-500 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop"
                alt=""
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <h2 className="text-slate-900 text-2xl font-bold">Grocery</h2>

                <p className="text-slate-600 mt-2">Fresh & healthy products</p>
              </div>
            </div>

            {/* Fragrance */}
            <div className="bg-white/70 backdrop-blur-xl border border-white rounded-3xl overflow-hidden hover:-translate-y-3 transition duration-500 shadow-2xl mt-10">
              <img
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop"
                alt=""
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <h2 className="text-slate-900 text-2xl font-bold">Fragrance</h2>

                <p className="text-slate-600 mt-2">
                  Luxury perfume collections
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
