# Project 1: Portfolio Page

## Overview

You will build your own portfolio page: a single page that shows who you are, your skills, your projects and a contact form. It must look good on a phone and on a laptop. You can put the finished page on your resume and keep improving it through the course.

You write two files: `index.html` (structure) and `styles.css` (all the styling). The grader reads both files and checks the HTML structure, accessibility basics and the CSS features from the Responsive Design module. It does not judge colours or design taste, so make it look the way you like.

## How to run

1. Download this repo as a ZIP (or clone it) and unzip it. Open the folder in VS Code.
2. In the terminal, inside the folder, run `bun install`. This installs `happy-dom`, which the tests use to read your HTML.
3. Run `bun test`. All 5 sample tests fail at the start. That is expected.
4. To see your page, open `index.html` in Chrome (double-click it, or use the VS Code Live Server extension). You can also run `bun run dev` and open the address it prints.

```text
p01-portfolio/
  package.json
  index.html          <- your page (has TODO comments)
  styles.css          <- all your CSS
  images/profile.svg  <- a placeholder photo you can use or replace
  tests/
    helpers.js
    sample.test.js    <- 5 sample tests
```

A `script.js` is optional (for example, for a dark mode button). It is not graded.

## Requirements

Use these exact ids and file names, because the tests look for them. Uppercase or lowercase tag names, extra spaces and line breaks do not matter.

**1. Document setup (in `index.html`)**

- The file starts with `<!DOCTYPE html>`.
- The `<html>` tag has a `lang` attribute, for example `lang="en"`.
- `<head>` has `<meta charset="UTF-8">`.
- `<head>` has the viewport tag: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`.
- `<head>` has a `<title>` with some text, for example your name.
- `<head>` links your CSS: `<link rel="stylesheet" href="styles.css">` (`href="./styles.css"` also works).

**2. Page structure**

- A `<header>` that contains a `<nav>`.
- The nav has links with these exact `href` values: `#about`, `#skills`, `#projects`, `#contact`.
- Exactly one `<main>`, with four `<section>` elements inside it: `id="about"`, `id="skills"`, `id="projects"`, `id="contact"`.
- Each of these four sections has an `<h2>` heading with text.
- Exactly **one** `<h1>` on the whole page (your name or a greeting), with text. Put it in the header or the about section.
- A `<footer>` (see point 7).

```html
<header>
  <a href="#about">Priya.dev</a>
  <nav>
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </nav>
</header>
<main>
  <section id="about">...</section>
  <section id="skills">...</section>
  <section id="projects">...</section>
  <section id="contact">...</section>
</main>
```

**3. About section** (`#about`)

- At least one `<img>` with a non-empty `src` (you can use `images/profile.svg` or your own photo).
- Every `<img>` in this section has a non-empty `alt` that describes the image, for example `alt="Photo of Priya Sharma"`.
- At least one `<p>` with a few lines about you.

**4. Skills section** (`#skills`)

- A `<ul>` (or `<ol>`) with at least **6** `<li>` items directly inside it.
- No `<li>` is empty.

**5. Projects section** (`#projects`)

- At least **3** project cards. Each card is an `<article>`.
- Each card has an `<h3>` (project name) and a `<p>` (short description), both with text.
- Each card has at least one link with a real `href` (not empty and not just `#`), for example your GitHub repo.
- **Every** link inside a card has `target="_blank"` (opens in a new tab) and a `rel` that contains `noopener`. Use `rel="noopener noreferrer"`. Without `noopener`, the new tab can control your page through `window.opener`.

```html
<article class="card">
  <h3>College Fest Site</h3>
  <p>A one-page site for our tech fest with event schedule and registration links.</p>
  <a href="https://github.com/priya/fest-site" target="_blank" rel="noopener noreferrer">View code</a>
</article>
```

**6. Contact section** (`#contact`)

A `<form>` inside `#contact` with these fields:

| Field | Tag and attributes |
|---|---|
| Name | `<input>` with `id="name"`, `type="text"` (or no `type`), `required` |
| Email | `<input>` with `id="email"`, `type="email"`, `required` |
| Message | `<textarea>` with `id="message"`, `required` |
| Submit | a `<button>` with `type="submit"` (or no `type`), or `<input type="submit">` |

Each of the three fields needs a `<label>` with text. Either use `for` with the same id, or put the field inside the label. A `placeholder` is **not** a label: screen readers and the tests do not count it.

```html
<form action="#" method="post">
  <label for="name">Name</label>
  <input type="text" id="name" name="name" required>

  <label>Email <input type="email" id="email" name="email" required></label>

  <label for="message">Message</label>
  <textarea id="message" name="message" required></textarea>

  <button type="submit">Send message</button>
</form>
```

**7. Footer**

The `<footer>` shows the © symbol and a year, for example `<p>&copy; 2026 Priya Sharma</p>`. Any year from 2000 to 2099 is fine.

**8. Clean HTML**

- No `style="..."` attribute on any element.
- No `<style>` block in `index.html`. All CSS goes in `styles.css`.

**9. CSS basics (in `styles.css`)**

- `box-sizing: border-box` is set (usually on `*, *::before, *::after`).
- A `:root` rule defines at least **3** custom properties, for example `--primary`, `--text`, `--bg`.
- At least **3 different** custom properties from `:root` are used somewhere with `var(...)`, for example `color: var(--text);`.
- A rule with `img` in its selector (for example `img` or `.about img`) sets `max-width: 100%`, so images shrink on small screens. `img { max-width: 100%; height: auto; }` is enough.

**10. CSS layout**

- Flexbox is used at least once: `display: flex` (or `inline-flex`). The nav links or the skills list are good places.
- Grid is used at least once: `display: grid` (or `inline-grid`). The project cards are a good place.
- At least one media query on screen width (`min-width` or `max-width`) with at least one rule inside it.

**11. Interaction states**

- At least one `:hover` rule (for example on nav links, cards or the button).
- At least one `:focus` or `:focus-visible` rule (for example on inputs or links), so keyboard users can see where they are.

Spaces and comments do not matter: `display:flex` and `display : flex` both count. CSS inside `/* comments */` is ignored, so commented-out code does not count. CSS nesting (`a { &:hover { ... } }`) also counts.

## Examples

A small `styles.css` that meets every CSS requirement (you will write more for a nice design):

```css
:root {
  --primary: #4c6ef5;
  --text: #1f2933;
  --bg: #f8f9fc;
}

*, *::before, *::after { box-sizing: border-box; }

body { color: var(--text); background: var(--bg); }

img { max-width: 100%; height: auto; }

nav { display: flex; gap: 1rem; }
nav a { color: var(--primary); }
nav a:hover, nav a:focus-visible { text-decoration: underline; }

.project-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }

/* phones get 1 column, screens 768px and wider get 3 */
@media (min-width: 768px) {
  .project-grid { grid-template-columns: repeat(3, 1fr); }
}
```

What the page should do in the browser:

| Screen width | Expected look |
|---|---|
| 375 px (phone) | Project cards stacked in one column, no sideways scrolling, photo fits the screen |
| 1280 px (laptop) | Cards side by side (the media query changes the grid) |
| Press Tab | Each link, input and the button shows a visible focus style |
| Click "Send message" with empty fields | The browser shows "Please fill out this field" because of `required` |
| Type `priya` in Email and submit | The browser asks for a valid email because of `type="email"` |

Mistakes that fail tests, with the fix:

| You wrote | Problem | Fix |
|---|---|---|
| `<img src="me.jpg">` | no `alt` | `<img src="me.jpg" alt="Photo of me">` |
| `<input id="email" placeholder="Email">` | no label, not `type="email"`, not `required` | add `<label for="email">`, `type="email"`, `required` |
| `<a href="..." target="_blank">` | missing `rel` | add `rel="noopener noreferrer"` |
| `<h1>` in the header and another in about | two `<h1>` tags | keep one `<h1>`, use `<h2>` for section titles |
| `<button style="color: red">` | inline style | give it a class and style it in `styles.css` |

## Grading

The grader runs **39 hidden tests** on your `index.html` and `styles.css`:

| Group | Tests | What is checked |
|---|---|---|
| Document setup | 6 | doctype, `lang`, charset, viewport, title, stylesheet link |
| Page structure | 6 | header/main/footer, nav inside header, one `<h1>`, nav links, four sections, `<h2>` in each |
| About section | 3 | image with `src`, `alt` text, paragraph |
| Skills section | 2 | at least 6 skills, none empty |
| Projects section | 4 | 3 or more cards, `<h3>` + `<p>`, real link, `target` + `rel` |
| Contact form | 6 | form, name, email, message, labels, submit button |
| Footer | 1 | © and year |
| Clean HTML | 2 | no `style` attributes, no `<style>` block |
| CSS basics | 4 | `box-sizing`, 3 custom properties, 3 used with `var()`, `img` max-width |
| CSS layout | 3 | flex, grid, media query |
| Interaction states | 2 | `:hover`, `:focus` |

Score = tests passed / 39 x 100. You need **60%** to pass. The 5 tests in `tests/sample.test.js` are copies of hidden tests.

Common problems:
- Almost every test fails: the files are not named exactly `index.html` and `styles.css`, or they are inside a sub-folder. Both must be at the top level of the repo.
- **clone_failed**: the grader could not clone your repo. It is private or the URL is wrong. Make the repo public and check the URL.
- **merge_failed**: your repo could not be combined with the test files. Keep the starter's folder layout and do not add a file named `tests`, `test` or `__tests__`.
- **install_failed**: `bun install` failed. This is rare, because the grader replaces your `package.json` with its own copy. Submit again; if it repeats, contact support.
- **run_failed**: no test report was produced. This is very rare in this project, because the tests only read `index.html` and `styles.css` as text. A missing or broken file only makes tests fail, it does not stop the run. Submit again; if it repeats, contact support.
- **timeout** / **memory_limit_exceeded**: the run got stuck or used too much memory. This should not happen with plain HTML and CSS. Submit again; if it repeats, contact support.

## How to submit

1. Create a **public** GitHub repo and push the whole folder: `index.html`, `styles.css`, `images/`, `package.json`. Do not push `node_modules` (the `.gitignore` already skips it).
2. Keep the file names exactly as given and keep both files at the top level. Do not add npm packages.
3. Submit the repo URL (for example `https://github.com/your-name/portfolio`) on LamiCons. The grader deletes your `tests/` folder and uses its own hidden tests.
4. Optional: turn on GitHub Pages (Settings > Pages > Deploy from branch `main`) to get a free live link for your resume.
