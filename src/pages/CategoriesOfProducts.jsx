import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import AddLoading from "../components/AddLoading";

const CategoriesOfProducts = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();

  const getData = async () => {
    try {
      const res = await api.get("/");

      const products = res.data.products;

      const uniqueCategories = [];

      products.forEach((item) => {
        const alreadyExists = uniqueCategories.find(
          (cat) => cat.name === item.category
        );

        if (!alreadyExists) {
          uniqueCategories.push({
            name: item.category,
            image: item.thumbnail,
          });
        }
      });

      setCategories(uniqueCategories);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  if (isLoading) {
    return <AddLoading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-200 py-10 px-5">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800">
          Shop By Categories
        </h1>

        <p className="text-slate-500 mt-3 text-lg">
          Explore products from different categories
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {categories.map((cat, index) => {
          return (
            <div
              key={index}
              onClick={() => navigate(`/products/${cat.name}`)}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                bg-white
                shadow-lg
                cursor-pointer
                transition-all
                duration-500
                hover:-translate-y-3
                hover:shadow-2xl
              "
            >
              <div className="overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="
                    w-full
                    h-64
                    object-cover
                    transition-transform
                    duration-700
                    group-hover:scale-110
                  "
                />
              </div>

              <div
                className="
                  absolute
                  inset-0
                  bg-black/20
                  opacity-0
                  group-hover:opacity-100
                  transition duration-500
                "
              ></div>

              <div className="p-5 relative z-10">
                <h2
                  className="
                    text-2xl
                    font-bold
                    capitalize
                    text-slate-800
                    group-hover:text-blue-600
                    transition-colors
                    duration-300
                  "
                >
                  {cat.name}
                </h2>

                <button
                  className="
                    mt-4
                    px-5
                    py-2
                    rounded-full
                    bg-slate-900
                    text-white
                    font-medium
                    transition-all
                    duration-300
                    group-hover:bg-blue-600
                    group-hover:scale-105
                  "
                >
                  Explore →
                </button>
              </div>

              <div
                className="
                  absolute
                  -top-10
                  -right-10
                  w-32
                  h-32
                  bg-blue-400/20
                  rounded-full
                  blur-3xl
                  opacity-0
                  group-hover:opacity-100
                  transition duration-700
                "
              ></div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoriesOfProducts;