# Todo App

A minimal single‑page application that demonstrates CRUD operations on a list of todos.

## Getting Started

1. **Clone the repository** and navigate to the project root.
2. **Serve the files**:
   ```bash
   npx http-server . -p 8000
   ```
   Or use any static‑file server of your choice.
3. **Open your browser** and visit `http://localhost:8000`.

The application runs entirely in the browser and stores the todo list in the browser's `localStorage`.

---

### Features

- **Add** a todo by typing in the input field and clicking **Add**.
- **Toggle** completion by clicking on the todo text.
- **Delete** a todo using the delete button next to each item.

---

### Implementation Details

- Vanilla JavaScript with no frameworks.
- CSS is scoped to the `.todo-app` container.
- Local storage key is `todos`.

---

### License

MIT