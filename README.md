# Tripleten web_project_around_es

## 📖 Project Description

**Around The U.S.** is an interactive web application developed as part of my Full Stack Web Development training at TripleTen.

The main purpose of this project was to apply and strengthen the knowledge acquired throughout the bootcamp by building a dynamic user interface that allows users to view, create, and manage content through interactive cards.

This project demonstrates key Front-End development concepts, including DOM manipulation, event handling, form validation, and responsive web design.

---

## 🎯 Learning Objectives

Throughout this project, I practiced and reinforced skills related to:

- Semantic HTML5 structure.
- Responsive design using CSS3.
- Styling organization following the BEM methodology.
- Dynamic DOM manipulation using JavaScript.
- Creation and management of reusable components.
- User event handling.
- Real-time form validation.
- HTML templates for dynamic content generation.
- Object-Oriented Programming with ES6 classes (`Card` and `FormValidator`).
- Code organization with JavaScript modules (`import` / `export`).
- Loosely coupled classes: `Section`, `Popup`, `PopupWithImage`, `PopupWithForm` and `UserInfo`, connected through callbacks in `index.js`.
- Class inheritance with `extends` and `super`.
- Modal (Popup) implementation.
- Version control with Git and GitHub.
- Application deployment using GitHub Pages.

---

## 🛠️ Technologies Used

### Front-End

- HTML5
- CSS3
- JavaScript (ES6+): classes and modules

### Methodologies & Tools

- BEM (Block Element Modifier)
- Flexbox
- CSS Grid
- Responsive Design
- Git
- GitHub
- GitHub Pages

---

## ✨ Features

### User Profile

- Edit profile name and description.
- Dynamic profile updates displayed on the page.

### Card Management

- Display predefined cards.
- Create new cards through a form.
- Delete existing cards.
- Interactive like functionality.

### Image Gallery

- Image preview through modal windows.
- Display image titles and descriptions.

### User Experience

- Modal closing functionality through:
  - Close button.
  - ESC key.
  - Overlay click.

- Real-time form validation.
- Automatic button enable/disable behavior based on form validity.

### Responsive Design

The application was built to provide a consistent experience across multiple screen sizes:

- Desktop
- Tablet
- Mobile

---

## 🔍 Technical Challenges

One of the main challenges during this project was implementing reusable card components using HTML templates and JavaScript DOM manipulation while keeping the code organized, scalable, and maintainable.

Another challenge was building a form validation system that improved the user experience by dynamically enabling and disabling action buttons based on input validity.

---

## 🧠 Skills Demonstrated

This project showcases practical experience in:

- DOM Manipulation
- Event-Driven Programming
- Form Validation
- Object-Oriented Programming (OOP)
- Modular JavaScript
- Dynamic Component Generation
- Responsive Web Design
- Scalable CSS Architecture
- Front-End Best Practices

---

## 🚀 Future Improvements

Potential future enhancements include:

- REST API integration.
- User authentication and authorization.
- Database persistence.
- Advanced profile management.
- Comment system.
- Migration to React.
- Full Stack implementation.

---

## 📁 Project Structure

```
src/
  index.html
  blocks/        → BEM block styles
  components/    → one class per file (Card, FormValidator, Section, Popup, PopupWithImage, PopupWithForm, UserInfo)
  images/
  pages/         → index.css and index.js (creates the instances and connects them)
  utils/         → constants (initial cards, validation settings, selectors)
  vendor/        → normalize.css and fonts
```

---

## 🌐 Live Demo

Project deployed with GitHub Pages:

🔗 https://dianapfuerte.github.io/web_project_around_es/src/

---

## 👩‍💻 Author

**Diana Paola Fuerte Cruz**

Mechatronics Engineer | Software Tester | Aspiring Full Stack Developer
