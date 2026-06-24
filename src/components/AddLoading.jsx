import React from "react";

const AddLoading = () => {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
      
      {/* Loader Container */}
      <div className="bg-white shadow-2xl rounded-3xl px-10 py-12 flex flex-col items-center border border-blue-100">
        
        {/* Animated Loader */}
        <div className="relative flex items-center justify-center">
          
          {/* Outer Pulse */}
          <div className="absolute w-24 h-24 rounded-full bg-blue-200 animate-ping opacity-40"></div>

          {/* Spinning Ring */}
          <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

          {/* Inner Circle */}
          <div className="absolute w-10 h-10 bg-blue-500 rounded-full shadow-lg"></div>
        </div>

        {/* Loading Text */}
        <h2 className="text-2xl font-bold text-slate-800 mt-8">
          Loading...
        </h2>

        <p className="text-gray-500 mt-2 text-center max-w-xs">
          Please wait while we prepare your amazing shopping experience.
        </p>

        {/* Animated Dots */}
        <div className="flex gap-2 mt-6">
          <span className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></span>

          <span
            className="w-3 h-3 bg-sky-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></span>

          <span
            className="w-3 h-3 bg-cyan-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.4s" }}
          ></span>
        </div>
      </div>
    </div>
  );
};

export default AddLoading;