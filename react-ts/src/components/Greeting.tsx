import { useState } from "react";
import Counter from "./Counter";

interface GreetingProps {
  course: string;
  year: number;
}

const Greeting = ({ course, year }: GreetingProps) => {
  const [value, setValue] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  return (
    <>
      <div className="flex text-xl wrap flex-col">
        <label className="mx-5">Enter your name</label>
        <input
          value={value}
          onChange={handleChange}
          className="border mx-5"
          type="text"
          placeholder="your name..."
        />
      </div>
      <h1 className="text-cyan-500 text-3xl flex justify-center my-3 border-2">
        Hello {value}, Welcome to {course}!
      </h1>
      <p className="flex justify-center text-xl text-amber-950">{year}</p>
      <Counter />
    </>
  );
};

export default Greeting;
