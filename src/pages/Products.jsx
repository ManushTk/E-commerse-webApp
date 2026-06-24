import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import AddLoading from "../components/AddLoading";

const Products = () => {
  const { category } = useParams();

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getProducts = async () => {
    try {
      let res;

      if (category) {
        res = await api.get(`/category/${category}`);
      } else {
        res = await api.get("/");
      }

      setProducts(res.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, [category]);

  if (isLoading) {
    return <AddLoading />;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5">
      {products.map((item) => {
        return (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2"
          >
            {/* Product Image */}
            <div className="overflow-hidden">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Product Details */}
            <div className="p-4">
              <h1 className="text-lg font-bold text-gray-800 line-clamp-1">
                {item.title}
              </h1>

              <p className="text-sm text-gray-500 capitalize mt-1">
                {item.category}
              </p>

              <div className="flex items-center justify-between mt-4">
                <h2 className="text-xl font-bold text-green-600">
                  ${item.price}
                </h2>

                <span className="bg-yellow-100 text-yellow-700 text-sm px-2 py-1 rounded-full">
                  ⭐ {item.rating}
                </span>
              </div>

              <Link to={`${item.id}`}>
                <button className="w-full mt-4 bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition-all duration-300">
                  View Product
                </button>
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Products;
