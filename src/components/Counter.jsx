import { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  // state-> component memory
  // Never use variables when state is needed.

  const handleIncrement = () => {
    //Never update state like this
    // count++
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count >= 1) setCount(count - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="counter-box">
      <p className="count">Count value: {count}</p>

      <div className="btn-box">
        <button className="btn btn-blue" onClick={handleIncrement}>
          Increment
        </button>
        <button className="btn btn-red" onClick={handleDecrement}>
          Decrement
        </button>
        <button className="btn btn-green" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
