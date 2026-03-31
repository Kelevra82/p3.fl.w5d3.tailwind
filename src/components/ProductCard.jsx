import React from "react";

export const ProductCard = () => {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white rounded-xl shadow-lg p-6 w-80">
          <img
            src="/classic-pancakes.jpg"
            alt="Classic Pancakes"
            className="rounded-lg mb-4"
          />

          <h1 className="font-bold text-2xl mb-1">Classic Pancakes</h1>
          <p className="text-blue-600 text-lg mb-4">$5.99</p>

          <button className="bg-green-600 text-white rounded-lg px-4 py-2 hover:bg-green-700">
            Buy Now
          </button>
        </div>
      </div>
    </>
  );
};
