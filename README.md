# Minimal Todo App

This repository contains a simple single‑page todo application built with vanilla HTML, CSS, and JavaScript.

## How to Run Locally

1. **Clone the repository** (if you haven’t already):
   ```bash
   git clone https://example.com/your-repo.git
   cd your-repo
   ```

2. **Open the app**
   The app is a static file, so you can open it directly in a browser:
   ```bash
   open index.html   # macOS
   xdg-open index.html   # Linux
   start index.html   # Windows
   ```

   Alternatively, you can start a simple HTTP server with Python:
   ```bash
   python3 -m http.server 8000
   ```
   and then navigate to `http://localhost:8000`.

3. **Interact**
   - Add a todo by typing into the input field and pressing **Enter** or clicking the **Add** button.
   - Mark a todo as complete by clicking the checkbox.
   - Delete a todo by clicking the **Delete** button next to it.

The application does not persist data between page reloads; all todos are stored in memory.

---

Enjoy experimenting with the minimal todo logic!