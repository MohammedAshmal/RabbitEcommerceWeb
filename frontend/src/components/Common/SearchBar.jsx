import React from "react";
import { useState } from "react";
import { HiMagnifyingGlass, HiMiniXMark } from "react-icons/hi2";

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleSeachToggle = () => {
    setIsOpen(!isOpen);
  };
  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchTerm);
    setIsOpen(false);
  };

  return (
    <div
      className={`flex items-center justify-center w-full transition-all duration-300 ${
        isOpen ? "absolute top-0 left-0 w-full bg-white h-24 z-50" : "w-auto"
      }`}
    >
      {isOpen ? (
        //Search Bar Opened
        <form
          onSubmit={handleSearch}
          className="relative flex items-center justify-center w-full"
        >
          <div className="relative w-1/2">
            <input
              type="text"
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              value={searchTerm}
              className="h-11 w-full pl-4 pr-20 text-sm bg-gray-50 border border-gray-300 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition"
            />

            {/* Search Icon */}
            <button
              type="submit"
              className="absolute right-12 top-1/2 -translate-y-1/2 text-gray-600 hover:text-red-500 transition"
            >
              <HiMagnifyingGlass className="h-5 w-5" />
            </button>

            {/* Clear (X) Icon */}
            <button
              type="button"
              onClick={handleSeachToggle}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-500 transition"
            >
              <HiMiniXMark className="h-5 w-5" />
            </button>
          </div>
        </form>
      ) : (
        <button onClick={handleSeachToggle}>
          <HiMagnifyingGlass className="h-5 w-5 text-gray-700" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
