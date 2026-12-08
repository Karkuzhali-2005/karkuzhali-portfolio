# Karkuzhali — Personal Portfolio Website

Responsive personal portfolio built with **HTML5**, **CSS3**, and **JavaScript** (ready for static hosting on GitHub Pages).

## Project Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── .nojekyll
├── README.md
└── assets/
    ├── images/
    │   ├── profile-placeholder.svg
    │   ├── project-hospital-analytics.svg
    │   ├── project-smart-helmet.svg
    │   ├── project-solar-dish.svg
    │   └── project-ecommerce.svg
    ├── certificates/
    │   └── .gitkeep
    └── resume/
        └── .gitkeep
```

## How to Customize

1. **Profile Photo**:
   - Your profile photo is stored at `assets/images/profile.jpg`.
   - To replace it later, overwrite `assets/images/profile.jpg` or update `PORTFOLIO_CONFIG.profileImage` in `script.js`.
2. **Resume PDF**:
   - Your resume PDF is stored at `assets/resume/Karkuzhali_Resume.pdf`.
   - To replace it later, overwrite `assets/resume/Karkuzhali_Resume.pdf` or update `PORTFOLIO_CONFIG.resumeUrl` in `script.js` and the `href` in `index.html`.
3. **Contact Form Email Delivery (Formspree)**:
   - Open `script.js` and paste your Formspree endpoint URL (e.g., `https://formspree.io/f/your_form_id`) into `PORTFOLIO_CONFIG.formspreeEndpoint`.
4. **Project GitHub Links**:
   - Open `script.js` and paste your actual repository URLs into `PORTFOLIO_CONFIG.projectRepos`.
5. **Certificates**:
   - Place certificate image files inside `assets/certificates/`.
   - Add entries to `PORTFOLIO_CONFIG.certificates` in `script.js` (example format is commented in `script.js`).

## GitHub Pages Deployment

1. Create a GitHub repository (e.g., `portfolio` or `Karkuzhali-2005.github.io`) under your GitHub account (`https://github.com/Karkuzhali-2005`).
2. Push all files from this `portfolio/` folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/Karkuzhali-2005/<REPO_NAME>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. Wait 1–2 minutes for GitHub Pages to publish your live public URL.
