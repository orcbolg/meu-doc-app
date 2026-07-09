import { useCallback, useState } from "react";

export type Operation = "+" | "-" | "×" | "÷";
export type Theme = "light" | "dark";
export type UIState = "idle" | "success" | "error";

export interface CalculationHistory {
  expression: string;
  result: string;
}

export interface CalculatorState {
  currentValue: string;
  previousValue: string;
  operation: Operation | null;
  history: CalculationHistory[];
  theme: Theme;
  uiState: UIState;
  errorMessage: string | null;
}

const MAX_DIGITS = 10;

const formatExpression = (
  previousValue: string,
  operation: Operation,
  currentValue: string,
  result: string,
) => `${previousValue} ${operation} ${currentValue} = ${result}`;

const calculateResult = (
  left: string,
  right: string,
  operation: Operation,
): string => {
  const leftNumber = parseFloat(left);
  const rightNumber = parseFloat(right);

  if (Number.isNaN(leftNumber) || Number.isNaN(rightNumber)) {
    return "0";
  }

  switch (operation) {
    case "+":
      return String(leftNumber + rightNumber);
    case "-":
      return String(leftNumber - rightNumber);
    case "×":
      return String(leftNumber * rightNumber);
    case "÷":
      if (rightNumber === 0) {
        return "Erro";
      }
      return String(leftNumber / rightNumber);
    default:
      return "0";
  }
};

export const useCalculator = () => {
  const [currentValue, setCurrentValue] = useState("0");
  const [previousValue, setPreviousValue] = useState("");
  const [operation, setOperation] = useState<Operation | null>(null);
  const [history, setHistory] = useState<CalculationHistory[]>([]);
  const [theme, setTheme] = useState<Theme>("light");
  const [uiState, setUiState] = useState<UIState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const reset = useCallback(() => {
    setCurrentValue("0");
    setPreviousValue("");
    setOperation(null);
    setUiState("idle");
    setErrorMessage(null);
  }, []);

  const appendHistory = useCallback((expression: string, result: string) => {
    setHistory((current) => [{ expression, result }, ...current.slice(0, 2)]);
  }, []);

  const setError = useCallback((message: string) => {
    setUiState("error");
    setErrorMessage(message);
    setCurrentValue("Erro");
  }, []);

  const inputDigit = useCallback(
    (digit: string) => {
      if (uiState === "error") {
        reset();
      }

      const normalized = digit.replace(/[^0-9]/g, "");
      if (!normalized) {
        return;
      }

      if (currentValue === "0") {
        setCurrentValue(normalized);
        return;
      }

      const nextValue = `${currentValue}${normalized}`;
      const hasTooManyDigits = nextValue.replace(/\D/g, "").length > MAX_DIGITS;
      if (hasTooManyDigits) {
        return;
      }

      setCurrentValue(nextValue);
    },
    [currentValue, reset, uiState],
  );

  const inputDecimal = useCallback(() => {
    if (uiState === "error") {
      reset();
    }

    if (currentValue.includes(".")) {
      return;
    }

    setCurrentValue((current) => (current === "" ? "0." : `${current}.`));
  }, [currentValue, reset, uiState]);

  const chooseOperation = useCallback(
    (nextOperation: Operation) => {
      if (uiState === "error") {
        return;
      }

      if (previousValue && operation && currentValue !== "") {
        const result = calculateResult(previousValue, currentValue, operation);
        if (result === "Erro") {
          setError("Erro");
          return;
        }
        appendHistory(
          formatExpression(previousValue, operation, currentValue, result),
          result,
        );
        setPreviousValue(result);
        setCurrentValue("0");
        setOperation(nextOperation);
        setUiState("idle");
        return;
      }

      setOperation(nextOperation);
      setPreviousValue(currentValue);
      setCurrentValue("0");
      setUiState("idle");
    },
    [appendHistory, currentValue, operation, previousValue, setError, uiState],
  );

  const evaluate = useCallback(() => {
    if (uiState === "error" || !operation || !previousValue) {
      return;
    }

    const result = calculateResult(previousValue, currentValue, operation);
    if (result === "Erro") {
      setError("Erro");
      return;
    }

    appendHistory(
      formatExpression(previousValue, operation, currentValue, result),
      result,
    );
    setCurrentValue(result);
    setPreviousValue("");
    setOperation(null);
    setUiState("success");
    setErrorMessage(null);
  }, [
    appendHistory,
    currentValue,
    operation,
    previousValue,
    setError,
    uiState,
  ]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }, []);

  const handleKeyboard = useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      const { key } = event;

      if (/^[0-9]$/.test(key)) {
        event.preventDefault();
        inputDigit(key);
        return;
      }

      if (key === ".") {
        event.preventDefault();
        inputDecimal();
        return;
      }

      if (key === "+" || key === "-" || key === "*" || key === "/") {
        event.preventDefault();
        const op = key === "*" ? "×" : key === "/" ? "÷" : (key as Operation);
        chooseOperation(op);
        return;
      }

      if (key === "Enter" || key === "=") {
        event.preventDefault();
        evaluate();
        return;
      }

      if (key === "Backspace") {
        event.preventDefault();
        setCurrentValue((current) =>
          current.length <= 1 ? "0" : current.slice(0, -1),
        );
        return;
      }

      if (key === "Escape") {
        event.preventDefault();
        reset();
      }
    },
    [chooseOperation, evaluate, inputDecimal, inputDigit, reset],
  );

  return {
    currentValue,
    previousValue,
    operation,
    history,
    theme,
    uiState,
    errorMessage,
    inputDigit,
    inputDecimal,
    chooseOperation,
    evaluate,
    clear: reset,
    toggleTheme,
    handleKeyboard,
  };
};
