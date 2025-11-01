const display = document.getElementById("display");
const historyList = document.getElementById("history-list");
let expression = "";
let memory = 0;

// Update display
function updateDisplay() {
  display.value = expression || "0";
}

// Add history
function addHistory(exp, result) {
  const li = document.createElement("li");
  li.textContent = `${exp} = ${result}`;
  historyList.prepend(li);
  localStorage.setItem("calcHistory", historyList.innerHTML);
}

// Load history
if (localStorage.getItem("calcHistory")) {
  historyList.innerHTML = localStorage.getItem("calcHistory");
}

// Button clicks
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.value;
    const func = btn.dataset.func;

    switch (func) {
      case "clear": expression = ""; break;
      case "back": expression = expression.slice(0,-1); break;
      case "sqrt": expression = `Math.sqrt(${expression})`; break;
      case "square": expression = `Math.pow(${expression},2)`; break;
      case "cube": expression = `Math.pow(${expression},3)`; break;
      case "sin": expression = `Math.sin(${expression})`; break;
      case "cos": expression = `Math.cos(${expression})`; break;
      case "tan": expression = `Math.tan(${expression})`; break;
      case "log": expression = `Math.log10(${expression})`; break;
      case "ln": expression = `Math.log(${expression})`; break;
      case "percent": expression = `(${expression})/100`; break;
      case "inverse": expression = `1/(${expression})`; break;
      case "memory-add": memory += eval(expression || "0"); break;
      case "memory-subtract": memory -= eval(expression || "0"); break;
      case "memory-recall": expression += memory; break;
      case "memory-clear": memory = 0; break;
      case "parenthesis": expression += btn.dataset.value; break;
      default:
        if (value === "π") expression += "Math.PI";
        else if (btn.id === "equals") {
          try {
            const result = eval(expression);
            addHistory(expression, result);
            expression = result.toString();
          } catch { expression = "Error"; }
        } else expression += value;
    }
    updateDisplay();
  });
});

// Keyboard support
document.addEventListener("keydown", e => {
  if ((e.key >= "0" && e.key <= "9") || ["+", "-", "*", "/", ".", "(", ")"].includes(e.key)) {
    expression += e.key;
  } else if (e.key === "Enter") {
    try {
      const result = eval(expression);
      addHistory(expression, result);
      expression = result.toString();
    } catch { expression = "Error"; }
  } else if (e.key === "Backspace") expression = expression.slice(0,-1);
  else if (e.key === "Escape") expression = "";
  updateDisplay();
});

// Dark/Light mode toggle
document.getElementById("mode-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
