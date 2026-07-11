import React, { useState } from "react";

export default function Counter() {
  const [counter, setCounter] = useState(0);

  const handleIncrease = () => {
    setCounter(counter + 1);
  };

  const handleDecrease = () => {
    setCounter(counter - 1);
  };
  return (
    <div>
      <div className="h-dvh flex flex-col justify-center items-center">
        <p className="text-4xl mb-8">{counter}</p>
        <div className="flex gap-4">
          <button
            className="py-1 px-6 min-w-32 border border-white rounded-2xl"
            onClick={handleDecrease}
          >
            Decrease
          </button>
          <button
            className="py-1 px-6 min-w-32 border border-white rounded-2xl"
            onClick={handleIncrease}
          >
            Increase
          </button>
        </div>
      </div>
    </div>
  );
}
