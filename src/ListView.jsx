import React from "react";

export default function ListView({ list, onReset, toggleSortOrder, sortOrder }) {
  const max = list.length > 0 ? Math.max(...list) : null;
  const min = list.length > 0 ? Math.min(...list) : null;

  return (
    <div className="mt-5 w-full max-w-md mx-auto shadow p-2">
      <h1 className="text-xl font-semibold text-left mb-3">Numbers list</h1>
      <div className="flex justify-between items-center mb-">
        <button
          onClick={toggleSortOrder}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Sort ({sortOrder})
        </button>
        <button
          onClick={onReset}
          className="px-4 py-2 bg-gray-700 text-white rounded"
        >
          Reset List
        </button>
      </div>
      <ul className=" p-4 ">
        {list.map((item, idx) => (
          <li
            key={idx}
            className={`py-1 ${
              item === max ? "text-green-600 font-bold" : ""
            } ${item === min ? "text-red-600 font-bold" : ""}`}
          >
            {item}
          </li>
        ))}
      </ul>
      {list.length >0 && (
        <p className="text-center text-black -mt-4 border p-2">Total numbers : {list.length}</p>
      )}

    </div>
  );
}

