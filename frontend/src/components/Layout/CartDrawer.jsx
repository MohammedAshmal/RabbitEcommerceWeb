import React from "react";
import CartContents from "../Cart/CartContents";
import { IoMdClose } from "react-icons/io";

const CartDrawer = ({ drawerOpen, toggleDrawer }) => {
  return (
    <div
      className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-1/4 h-full bg-white shadow-lg transform transition-transform duration-300 flex flex-col z-50 ${
        drawerOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Close Button */}
      <div className="flex justify-end p-4">
        <button onClick={toggleDrawer}>
          <IoMdClose className="h-6 w-6 text-gray-700 hover:text-black" />
        </button>
      </div>

      <div className="grow p-4 overflow-y-auto ">
        <div className="border-b border-gray-200">
          <h2 className="text-lg font-medium mb-4">Your Cart</h2>
        </div>
          {/* Companents for cart contents */}
          <CartContents />
      </div>

      {/* CheckOut Button and Message */}

      <div className="p-4 bg-white sticky bottom-0">
        <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-red-600 transition">
          Proceed to Checkout
        </button>
        <p className="text-sm tracking-tighter text-gray-500 mt-2 text-center">Shipping, tazes, and discount codes calculated at checkout</p>
      </div>
    </div>
  );
};

export default CartDrawer;
