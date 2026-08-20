# Web Dev L2 Calculator

A responsive, intermediate-level (Level 2) web calculator built using vanilla HTML, CSS, and JavaScript. This project focuses on DOM manipulation, clean layout architecture using CSS Grid, and dynamic state management for sequential math calculations.

## 🚀 Features & Requirements Met

- **Dual-Screen Display:** Shows both the current input/result and the history of the current operation sequence.
- **Full Keypad:** Includes numbers (0-9), decimal point, basic operators (`+`, `-`, `x`, `/`), an equals button, and control keys.
- **Operator Chaining:** Allows continuous sequential operations (e.g., typing `5 + 5 + 10 * 2` evaluates accurately as you type).
- **Division by Zero Protection:** Displays a clean `Error` message instead of crashing or outputs like `Infinity`.
- **Delete & Clear Controls:** Includes `C` to reset the entire application state and `DEL` to backspace the last digit entered.
- **CSS Grid Layout:** Grid-based layout for perfectly aligned, responsive, and tactile buttons.
- **Clean Architecture:** Strict decoupling of structure (HTML), styling (CSS), and logic (JS) using modern `addEventListener` syntax rather than inline scripts.

## 🛠️ Tech Stack

- **HTML5:** Semantic structure and layout containers.
- **CSS3:** Modern variables, Flexbox for centering, and CSS Grid for the button matrix.
- **JavaScript (ES6):** State management, event handling, logic encapsulation, and precise float formatting (`toFixed`).

