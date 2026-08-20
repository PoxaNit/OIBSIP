# Temperature Converter Website

A real-time, interactive temperature conversion web application developed for the **Oasis Infobyte (OIBSIP) Web Development Internship** (Level 1, Task 3). 

This project was built using modern web standards and optimized efficiently with the assistance of AI to ensure clean mathematical calculations, absolute zero constraint validations, and a sleek user interface layout.

## 🚀 Features

*   **Real-time Conversion:** Converts values immediately as you type (`oninput` events) or change units—no conversion button required.
*   **Dynamic Layout:** The column headers and output table rows adapt automatically to display the target units based on your current input selection.
*   **Absolute Zero Validation:** Includes built-in threshold validation preventing inputs below the scientific limit of absolute zero for all three scales:
    *   **Celsius:** Min `-273.15°C`
    *   **Fahrenheit:** Min `-459.67°F`
    *   **Kelvin:** Min `0K`
*   **Modern CSS UI:** Built with an elegant dark mode theme featuring fluid flexbox centering, custom CSS variables, and modern transitions.

## 🛠️ Tech Stack

*   **HTML5:** Semantic document structure using an interactive table block representation.
*   **CSS3:** Flexbox layouts, conditional CSS pseudoclasses (`:not(:empty)`), custom properties, and dark mode palette.
*   **JavaScript (ES6):** Dynamic mathematical conversions, conditional validations, and structural DOM manipulation.

## 📂 Project Structure

```bash
├── views/
│   └── index.html      # Project structure, template layout, and logical scripts
└── styles/
    └── index.css       # Layout styles, centering logic, and visual presentation
```

## 🧮 Mathematical Formulas Implemented

The application automatically toggles calculations based on the source unit:

*   **From Celsius:**
    *   Fahrenheit: $F = (C \times \frac{9}{5}) + 32$
    *   Kelvin: $K = C + 273.15$
*   **From Fahrenheit:**
    *   Celsius: $C = (F - 32) \times \frac{5}{9}$
    *   Kelvin: $K = ((F - 32) \times \frac{5}{9}) + 273.15$
*   **From Kelvin:**
    *   Celsius: $C = K - 273.15$
    *   Fahrenheit: $F = ((K - 273.15) \times \frac{9}{5}) + 32$

