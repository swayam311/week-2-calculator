import { useState } from "react";
import Display from "./components/Display";
import Keypad from "./components/Keypad";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");
  const [calculated, setCalculated] = useState(false);

  function handleClick(value) {
    if (value === "C") {
      setExpression("");
      setResult("0");
      setCalculated(false);
      return;
    }

    if (value === "DEL") {
      setExpression(expression.slice(0, -1));
      setCalculated(false);
      return;
    }

    if (value === "=") {
      if (expression === "" || /[+\-*/.]$/.test(expression)) {
        return;
      }

      try {
        // Only digits and calculator operators are allowed in the expression.
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
          return;
        }

        const answer = Function("return " + expression)();

        if (!Number.isFinite(answer)) {
          setResult("Cannot divide by zero");
        } else {
          setResult(String(Number(answer.toFixed(8))));
        }

        setCalculated(true);
      } catch {
        setResult("Error");
      }
      return;
    }

    if (["+", "-", "*", "/"].includes(value)) {
      let current = expression;

      if (calculated) {
        current = result === "Cannot divide by zero" ? "" : result;
        setCalculated(false);
      }

      if (current === "" && value !== "-") {
        return;
      }

      if (/[+\-*/]$/.test(current)) {
        current = current.slice(0, -1);
      }

      setExpression(current + value);
      return;
    }

    if (value === ".") {
      let current = calculated ? "" : expression;
      const numbers = current.split(/[+\-*/]/);
      const lastNumber = numbers[numbers.length - 1];

      if (lastNumber.includes(".")) {
        return;
      }

      if (calculated) {
        setExpression("0.");
        setResult("0");
        setCalculated(false);
      } else if (current === "" || /[+\-*/]$/.test(current)) {
        setExpression(current + "0.");
      } else {
        setExpression(current + ".");
      }
      return;
    }

    if (calculated) {
      setExpression(value);
      setResult("0");
      setCalculated(false);
    } else {
      setExpression(expression + value);
    }
  }

  return (
    <main className="page">
      <section className="calculator">
        <h1>Calculator</h1>
        <Display expression={expression} result={result} />
        <Keypad onClick={handleClick} />
      </section>
    </main>
  );
}

export default App;
