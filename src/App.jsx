import React from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import SingleNote from "./components/SingleNote";

const App = () => {
  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6 flex flex-col gap-6">
        <Header />

        <SearchBar />

        <div className="flex gap-3 flex-wrap">
          <button className="px-4 py-2 rounded-xl bg-white shadow hover:bg-blue-100 transition"></button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          <SingleNote />
          <SingleNote />
          <SingleNote />
        </div>

        <button className="fixed bottom-8 right-8 bg-blue-600 text-white px-5 py-3 rounded-full shadow-xl hover:bg-blue-700 text-lg">
          Add Note
        </button>
      </div>
    </>
  );
};

export default App;
