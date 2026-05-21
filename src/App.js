import React, { useState } from "react";

function App() {
  // Scientific Calculator
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  // BMI Calculator
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");

  // Age Calculator
  const [dob, setDob] = useState("");
  const [age, setAge] = useState("");

  // Scientific Calculator Functions
  const handleClick = (value) => {
    setInput(input + value);
  };

  const calculate = () => {
    try {
      setResult(eval(input));
    } catch {
      setResult("Error");
    }
  };

  const clearInput = () => {
    setInput("");
    setResult("");
  };

  // BMI Calculator Function
  const calculateBMI = () => {
    if (!weight || !height) {
      alert("Please enter weight and height");
      return;
    }

    const heightInMeter = height / 100;
    const bmiValue = (
      weight /
      (heightInMeter * heightInMeter)
    ).toFixed(2);

    setBmi(bmiValue);
  };

  // Age Calculator Function
  const calculateAge = () => {
    if (!dob) {
      alert("Please select date of birth");
      return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();

    const monthDifference =
      today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      years--;
    }

    setAge(years);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Multi Calculator Website</h1>

      {/* Scientific Calculator */}
      <div style={styles.card}>
        <h2>Scientific Calculator</h2>

        <input
          type="text"
          value={input}
          readOnly
          style={styles.input}
        />

        <h3>Result: {result}</h3>

        <div style={styles.grid}>
          {[
            "7",
            "8",
            "9",
            "/",
            "4",
            "5",
            "6",
            "*",
            "1",
            "2",
            "3",
            "-",
            "0",
            ".",
            "+",
            "%",
          ].map((item) => (
            <button
              key={item}
              style={styles.button}
              onClick={() => handleClick(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <button style={styles.equalBtn} onClick={calculate}>
          =
        </button>

        <button style={styles.clearBtn} onClick={clearInput}>
          Clear
        </button>
      </div>

      {/* BMI Calculator */}
      <div style={styles.card}>
        <h2>BMI Calculator</h2>

        <input
          type="number"
          placeholder="Weight in kg"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Height in cm"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          style={styles.input}
        />

        <button style={styles.equalBtn} onClick={calculateBMI}>
          Calculate BMI
        </button>

        <h3>Your BMI: {bmi}</h3>
      </div>

      {/* Age Calculator */}
      <div style={styles.card}>
        <h2>Age Calculator</h2>

        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          style={styles.input}
        />

        <button style={styles.equalBtn} onClick={calculateAge}>
          Calculate Age
        </button>

        <h3>Your Age: {age}</h3>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#f2f2f2",
    minHeight: "100vh",
    fontFamily: "Arial",
  },

  heading: {
    color: "#333",
  },

  card: {
    background: "white",
    width: "350px",
    margin: "20px auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
  },

  input: {
    width: "90%",
    padding: "10px",
    margin: "10px 0",
    fontSize: "16px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "10px",
    marginTop: "10px",
  },

  button: {
    padding: "15px",
    fontSize: "18px",
    cursor: "pointer",
  },

  equalBtn: {
    marginTop: "15px",
    padding: "10px 20px",
    fontSize: "18px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  clearBtn: {
    marginTop: "10px",
    padding: "10px 20px",
    fontSize: "18px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default App;