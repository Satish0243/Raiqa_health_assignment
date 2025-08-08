import React, { useState, useEffect } from "react";
import Counter from "./Counter";
import ListView from "./ListView";

function App() {
  const [count, setCount] = useState(0);
  const [list, setList] = useState(() => {
    const stored = localStorage.getItem("numberList");
    return stored ? JSON.parse(stored) : [];
  });
  const [sortOrder, setSortOrder] = useState("asc");

  const addToList = (num) => {
    setList((prev) => {
      if (!prev.includes(num)) {
        const newList = [...prev, num];
        return sortOrder === "asc"
          ? newList.sort((a, b) => a - b)
          : newList.sort((a, b) => b - a);
      }
      return prev;
    });
  };

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    setList((prev) => [...prev].reverse());
  };

  const resetList = () => setList([]);

  useEffect(() => {
    localStorage.setItem("numberList", JSON.stringify(list));
  }, [list]);

  return (
    <div className="min-h-screen  bg-gray-100 p-8">
      <h1 className="text-center text-2xl font-bold mb-2">Counter & List app</h1>
      <Counter count={count} setCount={setCount} onAdd={addToList} />
      <ListView
        list={list}
        onReset={resetList}
        toggleSortOrder={toggleSortOrder}
        sortOrder={sortOrder}
      />
    </div>
  );
}

export default App;

