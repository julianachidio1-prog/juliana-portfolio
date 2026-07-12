# Juliana Okoronkwo: Academic Portfolio

**Name:** Juliana Okoronkwo  
**Matric No:** 2025/B/DSC/0197  
**Department:** Data Science  
**Email:** j.okoronkwo6722@miva.edu.ng  
**Course:** COS 106 (Introduction to Web Technologies)  
**Institution:** MIVA Open University

---

## About This Project

This is my individual lab assessment submission for COS 106.  
It is a five-page responsive personal academic portfolio and student management website built using plain HTML, CSS, and vanilla JavaScript (no frameworks like React, Angular, or Vue). Everything is written from scratch to ensure complete control and understanding of the underlying web technologies.

---

## Pages and Features

| File | Page | Description and Elements |
|------|------|--------------------------|
| `index.html` | Home | Hero introduction, student details bio, profile image with fallback placeholder, CTA links. |
| `about.html` | About Me | Education timeline, career aspirations, technical skills bars with pure CSS animation, list of interests and hobbies. |
| `projects.html` | Projects | Three-column CSS Grid project card layout with lift/glow hover transitions, custom tech tags, responsive columns, and an accessible HTML5 video project demonstration player. |
| `planner.html` | Academic Planner | JavaScript task manager to add, toggle completion, filter (All/Active/Completed), delete tasks, and track pending count. |
| `contact.html` | Contact | Contact details sidebar and a customized contact form with inline JavaScript validation (email regex, phone formats, empty checks, and focus states). |

---

## Folder Structure

```
juliana-portfolio/
├── index.html
├── about.html
├── projects.html
├── planner.html
├── contact.html
├── css/
│   └── style.css            (Central stylesheet containing variables, resets, layout grids, keyframe animations, and page-specific styles)
├── js/
│   ├── main.js              (Shared navigation script handling mobile hamburger menu toggling and current active page link highlighting)
│   ├── planner.js           (Academic planner application code containing core array operations, DOM rendering, and HTML escaping)
│   └── contact-validation.js (Form input verification script containing regular expressions, error message nodes, and event handlers)
├── assets/
│   ├── images/              (Folder containing profile picture and project screenshots/graphics)
│   └── videos/              (Folder containing walkthrough screen recording demonstrations)
└── README.md
```

---

## Technical Details and Grading Criteria Fulfillment

### 1. Semantic HTML5 Structure
Every page utilizes clean, semantic elements instead of unstyled divisions. Structure includes:
- `<header>` for navigation bar.
- `<nav>` with `aria-label="Main navigation"` wrapping links.
- `<main id="main-content">` grouping the main content sections.
- `<section>` tags with matching `aria-labelledby` or `aria-label` headings.
- `<aside>` for the contact details sidebar.
- `<footer>` for copyright and student matric information.

### 2. Styling, Layouts, and Transitions (CSS3)
All styling is written in vanilla CSS, utilizing modern layouts and animations:
- **Design Tokens**: Standardized variables defined in `:root` (amber color `#f4a535` for branding, deep blues for "Midnight Scholar" dark theme, margins, shadows, and base fonts).
- **Flexbox**: Used for header wrapper layout, navigation links, timeline details, and horizontal hobby card cards.
- **CSS Grid**: Used on `projects.html` to lay out the project cards (three columns on desktop automatically transitioning to a single column on mobile screens) and on the index "Quick Links" section.
- **Hover Transitions**: Smooth `transition` effects on buttons, navigation links, and project cards (lift transform, shadow glow, and image scale zoom).
- **CSS Animations**: Pure CSS keyframe animations for the technical skill bars (`@keyframes grow-bar`) and task entry list items (`@keyframes slide-in`).
- **Media Queries**: Responsive breakpoints at `900px`, `768px`, and `480px` to handle mobile layouts, form stacking, and interactive hamburger menu slides.

### 3. Client-Side JavaScript Logic
No external library or utility was used. The logic handles:
- **Hamburger Navigation Menu**: `main.js` toggles classes and updates `aria-expanded` and `aria-hidden` attributes for assistive technology.
- **Single Source of Truth Re-rendering**: `planner.js` keeps tasks in a single array and re-draws the task list nodes on every mutation (add, toggle, delete).
- **Regex and Formatting Checks**: `contact-validation.js` inspects fields against patterns (using email regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` and phone validator rules) and updates DOM validation message spans in real-time.

### 4. Accessibility (A11y)
- High-contrast typography and color schemes.
- Clickable keyboard skip-to-content links (`.skip-link`) active on Tab focus.
- Keyboard-visible focus rings (`:focus-visible`) for all interactive elements.
- ARIA landmarks (`role`, `aria-live`, `aria-atomic`, `aria-pressed`, `aria-describedby`).
- Safe output handling (`escapeHtml`) on task rendering to block cross-site scripting (XSS).

---

## How to Run Locally

1. Clone or download this project folder to your local computer.
2. Double-click `index.html` to open it directly in any web browser.
3. You can navigate through all five pages using the header links.

*Note on Local Server (Optional):*  
If you want to resolve browser security restrictions regarding local file loading for assets, run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.

---

## Step-by-Step GitHub Pages Deployment Guide

To host this website live on GitHub Pages for final submission, follow these steps:

### Step 1: Create a GitHub Repository
1. Log in to your GitHub account (create one at [github.com](https://github.com) if you do not have one).
2. Click the **New** button (or **Create Repository**) in the top right.
3. Name your repository (for example, `academic-portfolio`).
4. Set the visibility to **Public** (required for free GitHub Pages hosting).
5. Leave "Add a README file" unchecked (since we already have this README file).
6. Click **Create repository**.

### Step 2: Upload Your Files
You can upload the files using either the GitHub Web Interface or Git Command Line.

#### Option A: Web Interface (Easiest)
1. In your new empty repository, click the link that says **uploading an existing file**.
2. Drag and drop all files and folders (including `css/`, `js/`, `assets/` folders) from your computer into the box.
3. Wait for all files to load.
4. Scroll down, write a commit message (for example, `Initial commit`), and click **Commit changes**.

#### Option B: Git Command Line (Recommended for developers)
1. Open terminal/command prompt in your project folder.
2. Initialize Git, add files, and commit:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of academic portfolio"
   ```
3. Copy the commands under "or push an existing repository from the command line" from your GitHub repository page and run them:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/academic-portfolio.git
   git push -u origin main
   ```

### Step 3: Enable GitHub Pages
1. Go to your repository page on GitHub.
2. Click on the **Settings** tab (gear icon) in the navigation menu at the top of the repository page.
3. On the left sidebar under the "Code and automation" section, click on **Pages**.
4. Under "Build and deployment", locate the **Branch** dropdown.
5. Change the branch from **None** to **main** (or the name of your default branch).
6. Keep the folder dropdown set to **/(root)**.
7. Click the **Save** button.

### Step 4: Access Your Live Site
1. Wait 1 to 2 minutes for GitHub to build and deploy the pages.
2. Refresh the GitHub Pages settings page. You will see a banner at the top showing your live URL (for example: `Your site is live at https://YOUR_USERNAME.github.io/academic-portfolio/`).
3. Click the link to verify everything loads correctly.
4. Copy the URL and paste it under the "Deployment" section of your final submission details.

---

## Submission Details

- **Student Name:** Juliana Okoronkwo
- **Course:** COS 106 - Introduction to Web Technologies
- **Live Page Link:** _To be filled after enabling GitHub Pages (see Step 4)_
- **Repository Link:** _To be filled after creating the repository (see Step 2)_
