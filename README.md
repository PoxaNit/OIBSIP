# Task Manager (To-Do Web App)

An interactive daily task management web application built purely with native web technologies. The project allows users to create, edit, toggle completion status, and permanently delete tasks, organizing them dynamically into separate active and completed lists.

## 🚀 Tech Stack

*   **HTML5:** Semantic structuring of the core application layout and input forms.
*   **CSS3:** Modern, clean, and responsive design utilizing Flexbox layout without external UI frameworks.
*   **JavaScript (Vanilla):** State-driven UI logic, dynamic DOM manipulation, and data persistence via browser APIs.

## ✨ Implemented Features

The project fully satisfies all core requirements and bonus objectives:

- [x] **Data Input:** Text field with built-in validation and an "Add Task" button.
- [x] **Immediate Reactivity:** Newly added tasks appear instantly inside the Pending Tasks list.
- [x] **Completion Toggle:** Checkboxes that seamlessly transfer tasks between "Pending" and "Completed" lists.
- [x] **Inline Editing:** An "Edit" button that replaces static text with an input field (saves automatically on `Enter` or `blur`; cancels on `Esc`).
- [x] **Permanent Deletion:** Immediate removal of tasks from either list.
- [x] **Dynamic Counters:** Active badges tracking numbers of items (e.g., "X pending" and "Y completed").
- [x] **Empty State Messaging (Bonus):** Tailored friendly placeholders displayed conditionally when a specific list contains zero tasks.
- [x] **Timestamps (Bonus):** Informative metadata displaying the exact date/time when a task was originally created and when it was completed.
- [x] **Local Persistence (Bonus):** Native `localStorage` integration to prevent data loss across page refreshes or browser restarts.

## 🛠️ Architectural Insights (JavaScript)

The application architectural flow is modeled around the concept of a **Single Source of Truth**:
*   A single global array called `tasks` maintains the absolute current state of all to-dos.
*   Any user interactions (adding, toggling, editing, or deleting) change this array first and subsequently invoke a central `saveAndRender()` function.
*   The `render()` function completely clears out old DOM tree nodes and builds fresh presentation lists based on the newly updated data array. This design prevents UI sync bugs and ensures data integrity.

