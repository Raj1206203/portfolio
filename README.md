# Raj D Patel — Personal Portfolio

Welcome to the repository for my professional developer portfolio. This is a clean, modern, and responsive static website built to showcase my qualifications as a Full Stack Developer, highlighting my skills, projects, and academic background.

The design features a dark developer-themed aesthetic, custom-styled terminal mockups, layout animations, and accessibility features.

---

## Table of Contents

- [About](#about)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running Locally](#running-locally)
- [Deployment](#deployment)
  - [Deploying to GitHub Pages](#deploying-to-github-pages)
  - [Deploying to Vercel](#deploying-to-vercel)
- [Customization Guide](#customization-guide)
  - [Updating Project Links](#updating-project-links)
  - [Adding Your Resume PDF](#adding-your-resume-pdf)
  - [Modifying Colors / Styling](#modifying-colors--styling)
- [GitHub Commands](#github-commands)
- [Contact](#contact)

---

## About

I am a BCA graduate and aspiring Full Stack Developer with a passion for building modern web applications. This website serves as a digital representation of my skills, capabilities, education timeline, and personal details, and acts as a central hub for recruiters to learn more about my background and connect with me.

---

## Features

- **Developer-Focused Visual Identity:** Instead of a generic photograph, the design utilizes an interactive mock developer terminal displaying active typewriter CLI execution and code snippets.
- **Glassmorphism Styling:** Premium translucent sticky navigation bar transitions dynamically during page scrolling.
- **Dynamic Active Navigation:** Automatically tracks and highlights the active section in the header menu using `IntersectionObserver`.
- **Typing Code Animation:** Interactive developer terminal simulator in the hero section displaying JSON settings.
- **Timeline Integration:** A clean, professional timeline layout tracking my education details.
- **HTML/CSS Project Previews:** Beautiful terminal-style code containers inside project cards to avoid blank preview images or low-quality mockups.
- **Form Validation System:** Complete client-side input checking (Name, Email format, Subject, Message min-length) with responsive success and error alerts.
- **Scroll-to-Top Indicator:** Floating navigation action button which surfaces when the page is scrolled down.
- **Fully Responsive Layout:** Fully optimized for desktop, laptop, tablet, and mobile (tested from 320px up to 1440px+).
- **Accessibility Friendly:** Respects user operating system settings for animations (`prefers-reduced-motion: reduce`) by disabling transitions automatically.
- **SEO Ready:** Complete meta description, keywords, Open Graph, and Twitter metadata.

---

## Technologies Used

- **Structure:** HTML5 (Semantic elements)
- **Styling:** CSS3 & Bootstrap v5.3.3 (Loaded via official jsDelivr CDN)
- **Icons:** Bootstrap Icons v1.11.3 (Loaded via jsDelivr CDN)
- **Fonts:** "Inter" & "Fira Code" (Loaded via Google Fonts)
- **Behavior:** Vanilla JavaScript (ES6+, zero external library dependencies)

---

## Project Structure

```text
raj-portfolio/
│
├── index.html           # Main markup file containing all portfolio sections
│
├── css/
│   └── style.css        # Core custom stylesheet (Color system, terminal design, animations)
│
├── js/
│   └── script.js        # Site logic (typewriter, scrolling highlights, form validation)
│
├── assets/
│   ├── images/          # Image assets folder
│   ├── icons/           # Custom icons folder
│   ├── favicon/         # Scalable SVG site favicon
│   └── resume/          # Folder containing resume PDF download
│       └── PLACE_YOUR_RESUME_PDF_HERE.txt
│
├── .gitignore           # Git version control ignore configurations
├── LICENSE              # License documentation (MIT)
└── README.md            # Project guide and execution documentation
```

---

## Getting Started

To get started with the project, simply clone or download this repository to your local system.

Since this is a fully static website built with pure HTML, CSS, and JavaScript, **it does not require any build tools, server setup, or npm package installation**. Everything runs out of the box in the browser.

---

## Running Locally

You can launch and view the portfolio locally using any of these simple methods:

1. **Direct Launch:** Double-click on [index.html](file:///d:/Project/personal_portfolio/index.html) (or right-click and choose to open with your preferred browser like Google Chrome, Microsoft Edge, Mozilla Firefox, or Safari).
2. **VS Code Live Server:** If you are using VS Code, install the extension **Live Server**, open the project workspace folder, and click the **Go Live** button in the status bar (usually at the bottom right). This launches a local server and auto-reloads the page when files change.
3. **Simple HTTP Server (Python):** If you have Python installed, open your command prompt/terminal, navigate to the project directory, and run:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your web browser.

---

## Deployment

### Deploying to GitHub Pages

GitHub Pages is a free hosting service provided by GitHub for static sites.

1. Create a repository on GitHub.
2. Push your files to your repository (see the [GitHub Commands](#github-commands) section below).
3. On GitHub, navigate to your repository's **Settings** tab.
4. Locate the **Pages** menu item under the *Code and automation* section.
5. Under **Build and deployment**, select **Deploy from a branch** as the source.
6. Under **Branch**, select `main` (or `master`) and target `/root`, then click **Save**.
7. Wait a couple of minutes, then refresh the page. You will see a link indicating that your site is live, usually styled as:
   `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/`

### Deploying to Vercel

Vercel is a cloud platform for static sites and serverless functions that offers immediate deployment.

1. Sign up/log in to [Vercel](https://vercel.com).
2. Click **Add New** and choose **Project**.
3. Import your GitHub repository containing this project.
4. In the configuration stage, leave all setting inputs (Build Command, Output Directory) at their defaults since it is a static project.
5. Click **Deploy**. Vercel will build and host your portfolio, generating a production-ready link (e.g. `https://your-project-name.vercel.app`).

---

## Customization Guide

### Updating Project Links

To add your actual project details and redirect readers to your live sites:
1. Open [index.html](file:///d:/Project/personal_portfolio/index.html) in your code editor.
2. Search for the `<section id="projects">` block.
3. Under **E-Commerce Website** or **Todo Website**, look for the button links in the `<div class="project-btn-group">`:
   - Replace the `href="https://github.com/Raj1206203"` URL with your specific GitHub project repository URL.
   - Replace the `href="#"` URL in the **Live Demo** button with your hosted project URL.

### Adding Your Resume PDF

1. Name your resume document exactly: `Raj_D_Patel_Resume.pdf`
2. Place this PDF file inside the `assets/resume/` folder.
3. The "Download Resume" action button on the home/hero page will automatically find and download it.

### Modifying Colors / Styling

To change the theme styling or colors of the website:
1. Open [css/style.css](file:///d:/Project/personal_portfolio/css/style.css).
2. Locate the `:root` pseudo-class declaration at the top of the file.
3. Modify the Hex color values for the following variables to change elements globally:
   - `--bg-primary` (main page background)
   - `--bg-secondary` (alternate section background)
   - `--bg-card` (cards, timeline elements, and input backgrounds)
   - `--accent-primary` (primary buttons, icons, highlights)
   - `--accent-secondary` (badges, borders, primary accent transitions)
   - `--text-main` & `--text-secondary` (main and support typography colors)

---

## GitHub Commands

If you want to initialize, commit, and push this portfolio project to a new GitHub repository, run the following commands in your git command shell within the root folder:

```bash
# Initialize git repository
git init

# Add all files to staging index
git add .

# Create your first commit
git commit -m "Initial portfolio website"

# Rename default branch to main
git branch -M main

# Add remote origin link (replace YOUR_GITHUB_REPOSITORY_URL with your repository path)
git remote add origin YOUR_GITHUB_REPOSITORY_URL

# Push files to the main branch
git push -u origin main
```

---

## Contact

- **Name:** Raj D Patel
- **Title:** Full Stack Developer
- **Email:** raj.ptl.120603@gmail.com
- **Phone:** +91 85112 29003
- **LinkedIn:** [www.linkedin.com/in/raj-patel-11a0a6375](http://www.linkedin.com/in/raj-patel-11a0a6375)
- **GitHub:** [https://github.com/Raj1206203](https://github.com/Raj1206203)
