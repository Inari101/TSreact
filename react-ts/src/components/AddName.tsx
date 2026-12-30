import { useState } from "react";

const AddName = () => {
  const [value, setValue] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };
  return (
    <div className="flex text-xl wrap flex-col">
      <label className="mx-5">Enter your name</label>
      <input
      value = {value}
        onChange={handleChange}
        className="border mx-5"
        type="text"
        placeholder="your name..."
      />
    </div>
  );
};

export default AddName;
