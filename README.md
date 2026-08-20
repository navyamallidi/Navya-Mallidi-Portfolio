# Navya Mallidi — Personal Portfolio Website

> **Technical Trainer | DSA Educator | Developer**  
> *"Turning complex problems into simple learning experiences."*

A modern, premium, fully responsive personal portfolio website built using **strictly HTML5, CSS3, and Vanilla JavaScript** with zero framework dependencies.

---

## 📁 Project Structure

```text
portfolio/
│
├── index.html          # Semantic HTML5 Structure
├── style.css           # Pure CSS3 styling, custom properties & dark theme
├── script.js           # Vanilla JavaScript for animations, themes & data
│
├── assets/
│   ├── images/         # Project & profile images
│   ├── icons/          # Vector and icon assets
│   └── resume/
│       └── resume.pdf  # Downloadable PDF Resume
│
└── README.md           # Documentation & Customization Guide
```

---

## ✨ Features

- **Pure Vanilla Web Architecture**: No React, no Tailwind, no frameworks. Clean, fast, and maintainable.
- **Theme Toggle with Persistence**: Light and Dark modes with automatic system preference detection and `localStorage` state saving.
- **Dynamic Projects Array**: Projects in `script.js` can be added, edited, or removed in one place.
- **Interactive Terminal**: Real typing animation with interactive command prompt (`help`, `skills`, `topics`, `projects`, `contact`, `quote`, `clear`).
- **Teaching & Impact Metrics**: Animated stat counters and visual methodology process flow (horizontal on desktop, vertical on mobile).
- **Interactive DSA Topics**: 12 curated DSA concept cards with interactive descriptions and complexity badges.
- **Validated Contact Form**: Client-side field validations with real-time feedback and success toasts.
- **Scroll Reveal Animations**: Smooth entry animations using native `IntersectionObserver`.

---

## 🛠️ Customization Guide

### 1. Update Project Data
Open `script.js` and modify the `projects` array:
```javascript
const projects = [
  {
    id: 'your-project',
    title: 'Your Project Title',
    category: 'Web Development',
    icon: '⚡',
    description: 'Detailed description here...',
    features: ['Feature 1', 'Feature 2'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/yourusername/repo',
    demo: 'https://yourdemo.com'
  }
];
```

### 2. Update Resume
Replace the file located at `assets/resume/resume.pdf` with your updated PDF.

### 3. Update Experience & Statistics
In `index.html`, locate `#teaching` to modify stats (`data-target="1500"`), or `#experience` to edit roles, companies, dates, and responsibilities.

---

## 📜 License
&copy; 2026 Navya Mallidi. Built with curiosity and code.
