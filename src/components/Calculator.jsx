import { useState } from "react";

export default function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  function handleSum() {
    const a = Number(num1);
    const b = Number(num2);
    setResult(a + b);
  }

  function handleClear() {
    setNum1("");
    setNum2("");
    setResult("");
  }

  return (
    <div
      style={{
        maxWidth: 420,
        margin: "40px auto",
        fontFamily: "Arial",
        background: "#2b2f36",
        color: "#f5f5f5",
        padding: 24,
        borderRadius: 12,
        boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
      }}
    >
      <h1>Interactive Calculator</h1>

      <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="First number"
          style={{
            flex: 1,
            padding: 10,
            background: "#3a3f47",
            color: "#ffffff",
            border: "1px solid #555",
            borderRadius: 6,
          }}
        />
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Second number"
          style={{
            flex: 1,
            padding: 10,
            background: "#3a3f47",
            color: "#ffffff",
            border: "1px solid #555",
            borderRadius: 6,
          }}
        />
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <button onClick={handleSum} style={{ flex: 1, padding: 10 }}>
          Calculate Sum
        </button>
        <button onClick={handleClear} style={{ flex: 1, padding: 10 }}>
          Clear
        </button>
      </div>

      <h2>Result: {result === "" ? 0 : result}</h2>
    </div>
  );
}
