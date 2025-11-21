import React from "react";

const SearchBar = () => {
  return (
    <>
      <div className="w-full">
        <input
          type="text"
          placeholder="Search notes..."
          className="w-full p-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
    </>
  );
};

export default SearchBar;
