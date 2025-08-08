// import React from "react";

// export default function Counter({ count, setCount, onAdd }) {
//   const increment = () => setCount((prev) => prev + 1);
//   const decrement = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));
//   const handleAdd = () => {
//     if (count > 0) {
//       onAdd(count);
//       setCount(0);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center gap-4 ">
//       <h1 className="text-2xl font-bold">Counter: {count}</h1>
//       <div className="flex gap-4 ">
//         <button onClick={decrement} className="px-4 py-2 bg-red-500 text-white rounded">-</button>
//         <button onClick={increment} className="px-4 py-2 bg-green-500 text-white rounded">+</button>
//         <button onClick={handleAdd} className="px-4 py-2 bg-blue-500 text-white rounded">Add</button>
//       </div>
//     </div>
//   );
// }

import React from "react";

export default function Counter({ count, setCount, onAdd }) {
  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));
  const handleAdd = () => {
    if (count > 0) {
      onAdd(count);
      setCount(0);
    }
  };

  return (
    <div className="flex flex-col  gap-4 p-4 shadow mt-4 w-full max-w-md mx-auto  ">
     
      <h1 className="text-xl font-semibold ">Counter:</h1>

      <div className="flex items-center text-center m-auto gap-4 mb-2 mt-2">
        <button
          onClick={decrement}
          className="px-4 py-1 border-2 border-blue-500 rounded-full font-bold"
        >
          -
        </button>
        <span className="text-2xl px-10 font-bold">{count}</span>
        <button
          onClick={increment}
          className="px-4 py-1 border-2 border-blue-500  rounded-full font-bold"
        >
          +
        </button>
      </div>

      <button
        onClick={handleAdd}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Add to list
      </button>
    </div>
  );
}
