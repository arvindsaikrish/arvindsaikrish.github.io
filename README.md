# arvindsaikrish.github.io

Personal webpage for **Arvind Sai Krishnan**, designed with a minimal light editorial theme and zero build dependencies so it deploys cleanly on GitHub Pages.

## Local Preview

Open `index.html` directly in your browser, or run a quick local static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying for Free on GitHub Pages

1. Go to [GitHub](https://github.com/new) (signed into `@arvindsaikrish`) and create a **public** repository named **`arvindsaikrish.github.io`** (leave it empty—no README or license).
2. From this folder, push the site to GitHub:

   ```bash
   git remote add origin https://github.com/arvindsaikrish/arvindsaikrish.github.io.git
   git push -u origin main
   ```

3. Within ~1 minute, GitHub Pages automatically publishes your site at:
   **https://arvindsaikrish.github.io**

4. *(Optional)* To verify or add a custom domain later, open **Settings → Pages** in the repository.

## Updating Content

- Edit `index.html` to update your bio, experience, publications, projects, education, or add your email/resume link.
- Edit `styles.css` CSS variables at the top of the file (`--bg`, `--accent`, etc.) to tweak colors or spacing.
- Push changes to `main` and GitHub Pages redeploys automatically.
