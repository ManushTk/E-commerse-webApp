import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiLogIn } from "react-icons/fi";

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const formData = async (data) => {
    try {
      // GET USERS
      const res = await axios.get("http://localhost:3008/user");

      const existingUserData = res.data;

      // CHECK USER
      const user = existingUserData.find(
        (item) => item.email === data.email && item.password === data.password,
      );

      // LOGIN SUCCESS
      if (user) {
        // STORE USER IN LOCAL STORAGE
        localStorage.setItem("user", JSON.stringify(user));

        alert("Login Successful ✅");

        reset();

        navigate("/home");
      } else {
        alert("Invalid Email or Password ❌");
      }
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };

 return (
  <div
    className="min-h-screen flex items-center justify-center px-5 bg-cover bg-center bg-no-repeat relative"
    style={{
      backgroundImage:
      "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop')",
    }}
  >
    {/* OVERLAY */}
    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>

    {/* LOGIN CARD */}
    <div className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-xl shadow-2xl rounded-[32px] p-8 border border-white/40">
      {/* TOP SECTION */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-blue-800 mt-6 tracking-tight">
          Welcome Back
        </h1>

        <p className="text-gray-500 mt-3 text-lg">
          Login to your account
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit(formData)} className="space-y-6">
        {/* EMAIL */}
        <div>
          <label className="text-gray-700 font-semibold mb-3 block">
            Email Address
          </label>

          <div className="flex items-center bg-slate-100 border border-transparent rounded-2xl px-5 py-4 focus-within:border-indigo-500 focus-within:bg-white transition duration-300">
            <FiMail className="text-gray-500 text-xl" />

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full ml-3 outline-none bg-transparent text-gray-700"
              {...register("email", {
                required: "Email is required",
              })}
            />
          </div>

          {errors.email && (
            <p className="text-red-500 text-sm mt-2 font-medium">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div>
          <label className="text-gray-700 font-semibold mb-3 block">
            Password
          </label>

          <div className="flex items-center bg-slate-100 border border-transparent rounded-2xl px-5 py-4 focus-within:border-indigo-500 focus-within:bg-white transition duration-300">
            <FiLock className="text-gray-500 text-xl" />

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full ml-3 outline-none bg-transparent text-gray-700"
              {...register("password", {
                required: "Password is required",
              })}
            />
          </div>

          {errors.password && (
            <p className="text-red-500 text-sm mt-2 font-medium">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* LOGIN BUTTON */}
        <button
          type="submit"
          className="w-full bg-black hover:bg-indigo-600 text-white py-4 rounded-2xl text-lg font-bold shadow-xl transition duration-300"
        >
          Login
        </button>

        {/* SIGNUP LINK */}
        <div className="text-center pt-2">
          <p className="text-gray-600">
            Don&apos;t have an account?
            <Link
              to="/signup"
              className="text-indigo-600 font-semibold ml-2 hover:underline"
            >
              Signup
            </Link>
          </p>
        </div>
      </form>
    </div>
  </div>
);
};

export default Login;
