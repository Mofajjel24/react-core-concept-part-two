import { useState } from "react";

export default function Counter() {
  const handleAdd = () => {
    const newCount = count + 1;
    setCount(newCount);
  };
  const [count, setCount] = useState(0);
  const counterStyle = {
    border: "2px solid yellow",
    background: "lightgreen",
  };
  return (
    <div style={counterStyle}>
      <h3>Count:{count}</h3>
      <button>Add</button>
    </div>
  );
}
