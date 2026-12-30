import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState<number>(0);
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    count > 0 ? setCount(count - 1) : null;
  };
  return (
    <>
      <p className="flex justify-center text-2xl text-amber-950 my-4">
        Counter : {count}
      </p>
      <div className="flex justify-center py-5 my-20 ">
        <button
          className="hover:cursor-pointer border py-1 px-2 rounded-3xl bg-blue-600 text-white hover:opacity-50"
          onClick={increment}
        >
          Increment
        </button>
        <button
          className="hover:cursor-pointer border py-1 px-2 rounded-3xl bg-red-700 text-white hover:opacity-50"
          onClick={decrement}
        >
          Decrement
        </button>
      </div>
    </>
  );
};

export default Counter;
