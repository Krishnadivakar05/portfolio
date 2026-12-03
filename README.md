# My Personal Portfolio (Frontend)

A clean and responsive personal portfolio frontend built with **HTML5**, **CSS3**, and **Vanilla JavaScript** that dynamically fetches and displays projects from a live backend API[cite: 1, 2, 3].

## ✨ Features

* **Dynamic Project Loading:** Fetches project data (`title` and `description`) asynchronously from a REST API on page load[cite: 1, 2].
* **Responsive Grid Layout:** Uses CSS Grid (`auto-fit` and `minmax`) to adapt smoothly across mobile, tablet, and desktop screens[cite: 1, 3].
* **Modern Dark UI:** Styled with a slate dark theme, subtle hover animations, and loading/error states[cite: 1, 2, 3].

## 🛠️ Tech Stack

* **HTML5** – Semantic structure and container elements[cite: 1]
* **CSS3** – Responsive grid layout, styling, and hover transitions[cite: 3]
* **JavaScript (ES6+)** – `async/await` with `fetch()` API and DOM manipulation[cite: 2]
* **Backend API** – Connected to `https://portfolio-backend-2gtf.onrender.com/api/projects`[cite: 2]

## 📁 Project Structure

```text
├── index.html   # Main HTML structure and projects container
├── style.css    # Styling, dark theme, and responsive grid rules
└── script.js    # API integration and dynamic card rendering logic
```
[cite: 1, 2, 3]

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd <your-repository-folder>
   ```
2. **Run locally:**
   * Open `index.html` directly in your browser, or use an extension like **Live Server** in VS Code[cite: 1].
3. **Backend Note:**
   * The app fetches data from the hosted Render backend[cite: 2]. Free-tier instances on Render may take a few seconds to wake up on the first request.
   * If no projects are returned, you can add sample projects (`title` and `description`) to your backend database using tools like **Postman** or **Thunder Client**[cite: 2]
