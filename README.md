# Bharath Pagadala — Developer Portfolio

Minimal, zero-build static developer portfolio (`HTML` + `CSS` + vanilla `JS`) ready for GitHub Pages at **`bharathpagadala.is-a.dev`**.

## File Structure

- `data.js` — **Single source of truth** for all content, links, section toggles, and SEO metadata.
- `index.html` — Minimal semantic shell, fallback SEO/Open Graph tags, and inline `BP` SVG favicon.
- `styles.css` — Monochrome editorial design system with `:root` custom properties at the top of the file.
- `app.js` — DOM renderer, theme persistence (`prefers-color-scheme` + `localStorage`), copy-email toast, and graceful omission of empty fields.
- `CNAME` — Custom domain file (`bharathpagadala.is-a.dev`) for GitHub Pages.

---

## How to Edit Your Portfolio

All content updates happen in a single file: **`data.js`**. You do not need Node.js, npm, or any build step.

### 1. Edit Text or Replace `TODO:` Placeholders Directly on GitHub
1. Open [`data.js`](./data.js) in your GitHub repository.
2. Click the **Edit (pencil)** icon in the top-right corner of the file view.
3. Update your personal links under `profile.links` (`email`, `github`, `linkedin`, `resumeUrl`)—replace the `"TODO: ..."` placeholders with your real details, and upload `resume.pdf` to the repository root (or set `resumeUrl: ""` to hide the Resume button).
4. Click **Commit changes**. GitHub Pages updates the live site automatically.

> **Tip:** To hide any optional field (`url`, `repo`, `metric`, `resumeUrl`, `subtitle`, `tags`), set its value to `""` (or `[]`) or delete the property. `app.js` omits it cleanly without leaving broken links or empty separators.

### 2. Add or Reorder a Project, Experience, or Impact Item
At the bottom of the `impact`, `experience`, `projects`, and `stack` arrays in `data.js`, there is a commented `/* ---- TEMPLATE ---- */` block.

1. Copy the template object inside the array.
2. Paste it above the comment block, remove `/*` and `*/`, and fill in your values:

```js
{
  name: "my-new-service",
  subtitle: "Open Source",
  metric: "",
  description: "Short summary of what the service solves.",
  tags: ["Java", "Spring Boot"],
  url: "https://example.com",
  repo: "https://github.com/your-username/my-new-service",
},
```

3. Move objects up or down inside the array to reorder how they appear on the page.

### 3. Show or Hide an Entire Section
Inside `data.js`, flip any boolean in the `sections` object:

```js
sections: {
  impact: true,
  experience: true,
  projects: true,
  stack: false, // Hides the Technical Stack section and its top nav link
  footer: true,
},
```

### 4. Tweak Colors, Fonts, or Spacing
All colors, font sizes, spacing tokens, and `max-width` (`740px`) live in `:root` (and `[data-theme="dark"]`) at the very top of `styles.css`.

---

## Deploying on GitHub Pages + `is-a.dev`

### Step 1: Push to GitHub Pages
1. Create a GitHub repository (e.g., `<your-github-username>.github.io` or a project repo) and push these files to the `main` branch.
2. In the repository, go to **Settings → Pages**, deploy from branch `main` (`/ (root)`), and confirm the custom domain reads `bharathpagadala.is-a.dev` from `CNAME`.

### Step 2: Register `bharathpagadala.is-a.dev` via `is-a-dev/register`
1. Fork [`is-a-dev/register`](https://github.com/is-a-dev/register).
2. Create a new file at `domains/bharathpagadala.json` with the following snippet (replace `<your-github-username>` and `<your-email>` with your actual details, keeping strictly ASCII characters and no extra records alongside `CNAME`):

```json
{
  "owner": {
    "username": "<your-github-username>",
    "email": "<your-email@example.com>"
  },
  "records": {
    "CNAME": "<your-github-username>.github.io"
  }
}
```

3. Open a Pull Request to `is-a-dev/register`. Once merged, enable **Enforce HTTPS** in your repository's **Settings → Pages**.

---

## Local Preview

Because the portfolio reads from `window.PORTFOLIO_DATA` in `data.js`, you can preview it directly by opening `index.html` in a browser (`file://`), or by starting a local static server:

```bash
python3 -m http.server 8080
```
