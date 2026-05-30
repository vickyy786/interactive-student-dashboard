# 🎓 Interactive Student Dashboard

A fully interactive, client-side student dashboard built with **pure HTML, CSS, and JavaScript** — no frameworks, no paid tools, no backend required.

> **Live Demo:** [View on GitHub Pages](https://YOUR_USERNAME.github.io/interactive-student-dashboard/)  
> *(Update this link after deploying)*

---

## ✨ Features

| Feature | Description |
|---|---|
| 📱 **Responsive Navigation** | Glassmorphism navbar with mobile hamburger toggle and active-link tracking on scroll |
| 🔽 **Custom Dropdown** | Animated dropdown with keyboard & click-outside dismissal, renders feature detail cards |
| 🪟 **Modal Popup** | Open/close button, click-outside-to-close, Escape key support, and scroll lock |
| 📝 **Student Registration Form** | Full Name, Email, Phone, and Course fields with real-time validation and error messages |
| 🌗 **Theme Switcher** | Light & dark mode toggle with Local Storage persistence and system-preference detection |
| 🔢 **Live Character Counter** | Textarea with 250-character limit — color shifts at 80% (warning) and 100% (danger) |
| ❓ **FAQ Accordion** | 5 interactive questions with smooth expand/collapse animation |
| 📊 **Students Table** | Displays registered students from Local Storage with delete functionality |
| 🔔 **Toast Notifications** | Slide-in notifications for success, error, and info events |
| 🎬 **Scroll Animations** | IntersectionObserver-powered reveal animations on scroll |
| 🔢 **Hero Counters** | Animated number counters for Students, Courses, and Satisfaction stats |

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **HTML5** | Semantic structure and accessibility |
| **CSS3** | Custom properties, flexbox, grid, animations, and responsive design |
| **Vanilla JavaScript** | DOM manipulation, event handling, Local Storage, form validation |
| **Google Fonts** | Inter typeface |
| **Font Awesome 6** | Free icon library |

> ✅ **100% free and open-source** — no paid APIs, premium templates, or SaaS subscriptions.

---

## 📁 Folder Structure

```
interactive-student-dashboard/
├── index.html    → Main HTML structure
├── style.css     → Complete stylesheet with light/dark theming
├── script.js     → All JavaScript logic (modular functions)
└── README.md     → Project documentation
```

---

## 🚀 Getting Started

### Option 1 — Open Directly

Simply open `index.html` in any modern web browser. No build step or server needed.

### Option 2 — Local Server (optional)

```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve .
```

Then visit `http://localhost:8000` in your browser.

---

## 📱 Responsive Design

The dashboard is fully responsive across all device sizes:

| Breakpoint | Layout |
|---|---|
| **Desktop** (>900px) | Full multi-column layout |
| **Tablet** (641–900px) | 2-column feature grid, adjusted spacing |
| **Mobile** (≤640px) | Single column, hamburger nav, stacked elements |

---

## 🧠 JavaScript Concepts Used

- ✅ DOM Manipulation
- ✅ Event Listeners (click, scroll, blur, input, keydown, submit)
- ✅ Functions (modular, reusable)
- ✅ Arrays & Objects
- ✅ Local Storage (theme + student data persistence)
- ✅ Form Validation (regex-based email & phone validation)
- ✅ IntersectionObserver API
- ✅ Template Literals
- ✅ XSS Prevention (`escapeHTML`)

---

## 🌐 Deployment (GitHub Pages)

1. Push this repo to GitHub
2. Go to **Settings** → **Pages**
3. Set source to **Deploy from a branch** → `main` / `/ (root)`
4. Your site will be live at `https://YOUR_USERNAME.github.io/interactive-student-dashboard/`

---

## 📄 License

This project is open-source and available under the [MIT License](https://opensource.org/licenses/MIT).

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to fork this repo and submit a pull request.

---

<p align="center">
  Built with ❤️ using HTML, CSS & JavaScript
</p>
