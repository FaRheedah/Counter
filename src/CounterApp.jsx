import { useState } from "react";

function CounterApp() {
  const [count, setCount] = useState(0);
  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  const containerStyle = {
    display: "flex",
    justifyContent: "center",
  };

  const cardStyle = {
    padding: "20px",
    border: "2px solid grey",
    borderRadius: "8px",
    boxShadow: "0 3px 6px black",
    textAlign: "center",
    background: "linear-gradient(to right, grey, white, grey)",
  };

  const numberStyle = {
    fontSize: "25px",
    margin: "10px",
    color: "black",
    fontWeight: "bold",
  };

  const buttonGroupStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  };

  const buttonStyle = {
    padding: "10px 20px",
    border: "1px solid grey",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "16px",
  };

  const decreaseBtn = {
    ...buttonStyle,
    backgroundColor: "red",
    color: "white",
    fontWeight: 600,

  };

  const resetBtn = {
    ...buttonStyle,
    backgroundColor: "blue",
    color: "white",
  };

  const increaseBtn = {
    ...buttonStyle,
    backgroundColor: "green",
    color: "white",
    fontWeight: 600,
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1>
          <u>Counter</u>
        </h1>
        <p style={numberStyle}>{count}</p>
        <div style={buttonGroupStyle}>
          <button style={decreaseBtn} onClick={decrease}>
            -
          </button>
          <button style={resetBtn} onClick={reset}>
            Reset
          </button>
          <button style={increaseBtn} onClick={increase}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default CounterApp;
