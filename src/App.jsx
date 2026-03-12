import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [formula, setFormula] = useState("");
  const [evaluated, setEvaluated] = useState(false);

  const isOperator = /[+\-*/]/;

 const handleNumber = (num) => {
  if (evaluated) {
    setDisplay(num);
    setFormula(num);
    setEvaluated(false);
    return;
  }

  if (display === "0") {
    setDisplay(num);
    setFormula(formula === "" ? num : formula.slice(0, -1) + num);
  } else {
    setDisplay(display + num);
    setFormula(formula + num);
  }
};
  const handleDecimal = () => {
    if (!display.includes(".")) {
      setDisplay(display + ".");
      setFormula(formula + ".");
    }
  };
const handleOperator = (op) => {

  if (evaluated) {
    setFormula(display + op);
    setEvaluated(false);
    setDisplay(op);
    return;
  }

  const lastChar = formula.slice(-1);
  const secondLast = formula.slice(-2, -1);

  if (/[+\-*/]/.test(lastChar)) {

    if (op === "-" && lastChar !== "-") {
      setFormula(formula + op);
      setDisplay(op);
    } 
    else {
      
      if (/[+\-*/]/.test(secondLast)) {
        setFormula(formula.slice(0, -2) + op);
      } else {
        setFormula(formula.slice(0, -1) + op);
      }
      setDisplay(op);
    }

  } else {
    setFormula(formula + op);
    setDisplay(op);
  }

};

  const handleClear = () => {
    setDisplay("0");
    setFormula("");
    setEvaluated(false);
  };

  const handleEquals = () => {
    try {
      let expression = formula;
      expression = expression.replace(/x/g, "*");
      const result = eval(expression);
      setDisplay(result.toString());
      setFormula(result.toString());
      setEvaluated(true);
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <div className="calculator">

      <div id="display">{display}</div>

      <button id="clear" onClick={handleClear}>AC</button>

      <button id="seven" onClick={() => handleNumber("7")}>7</button>
      <button id="eight" onClick={() => handleNumber("8")}>8</button>
      <button id="nine" onClick={() => handleNumber("9")}>9</button>
      <button id="divide" onClick={() => handleOperator("/")}>/</button>

      <button id="four" onClick={() => handleNumber("4")}>4</button>
      <button id="five" onClick={() => handleNumber("5")}>5</button>
      <button id="six" onClick={() => handleNumber("6")}>6</button>
      <button id="multiply" onClick={() => handleOperator("*")}>*</button>

      <button id="one" onClick={() => handleNumber("1")}>1</button>
      <button id="two" onClick={() => handleNumber("2")}>2</button>
      <button id="three" onClick={() => handleNumber("3")}>3</button>
      <button id="subtract" onClick={() => handleOperator("-")}>-</button>

      <button id="zero" onClick={() => handleNumber("0")}>0</button>
      <button id="decimal" onClick={handleDecimal}>.</button>
      <button id="equals" onClick={handleEquals}>=</button>
      <button id="add" onClick={() => handleOperator("+")}>+</button>

    </div>
  );
}

export default App;