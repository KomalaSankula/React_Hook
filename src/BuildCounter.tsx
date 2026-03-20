import { useState } from "react";

const Count = () => {
  const [count, setCount] = useState<number>(0);

  const decreaseCount = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const increaseCount = () => {
    if (count < 10) {
      setCount(count + 1);
    }
  };

  return (
    <div>
      <h2>Count: {count}</h2>

      <button  onClick={decreaseCount}  disabled={count === 0} > Decrease </button>

      <button  onClick={increaseCount}  disabled={count === 10} >Increase </button>
    </div>
  );
};

export default Count;