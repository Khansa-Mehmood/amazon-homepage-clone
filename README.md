# Amazon Homepage Clone

A high-fidelity frontend replica of the Amazon homepage built from scratch using clean semantic markup, advanced CSS layout systems, and vanilla JavaScript. This project transitions standard static grids into a dynamic architecture by utilizing a centralized data model to render custom content blocks on the fly.

## 🚀 Features

* **Dynamic 2x2 Quad-Grids:** Automatically handles complex layouts by looping through item object sub-arrays to render uniform 4-pack product showcases.
* **Contextual Search Engine:** Features a real-time keyword filtering algorithm that screens matching titles and keywords across data collections.
* **Adaptive Layout Interaction:** Dynamically toggles view states—completely hiding the heavy hero slider carousel during active search states to optimize screen real estate.
* **Interactive State Tracking:** Features micro-animations and real-time state management that updates the navigation bar shopping basket counter on item selections.

## 💻 Tech Stack

**HTML5** | **CSS3** (Flexbox, Advanced Grid, Custom Layout Animations) | **Vanilla JavaScript** (ES6+).

## 📚 Core Concepts Covered

### 1. Dynamic Component Architecture
Moves away from static structural hardcoding. Category cards are fed programmatically from a central data array object using map projections (`.map()`) and dynamic template literal string interpolations.

### 2. Event-Driven Responsive Layouts
Utilizes keyboard and pointer event monitoring loop structures to smoothly toggle interface panels (such as hiding structural banner blocks during isolated query views) without breaking parent grid layouts.

### 3. DOM Management & Micro-Interactions
Manipulates DOM structures smoothly in real time, handling fallback asset rendering loops for dead image paths and injecting CSS transforms instantly when values alter.

## 🛠️ How to Run Locally

Open `index.html` directly in any modern web browser or run it using a local development server plugin.
