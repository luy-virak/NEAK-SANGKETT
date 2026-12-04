# Neak Sangkett — Cinematic Archive

A modern, responsive movie discovery and editorial archive web app styled after **The Noir Theater** design language. Explore top-rated films, upcoming releases, entertainment news, interactive archive filters, and rich movie detail pages — built with zero frameworks and zero build steps.

---

## Core Tech Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Google Fonts](https://img.shields.io/badge/Fonts-Epilogue_%26_Manrope-97a9ff?style=for-the-badge)

- **Markup:** Semantic HTML5 (`index.html`, `movie-detail.html`)
- **Styling:** Modular CSS3 with Custom Properties (`css/tokens.css`), CSS Grid, Flexbox, tonal dark-mode layering, and glassmorphism
- **Scripting:** Vanilla JavaScript (ES6+) split into modular scripts (`js/nav.js`, `js/movies-data.js`, `js/home.js`, `js/movie-detail.js`)
- **Typography:** Google Fonts — **Epilogue** (editorial headlines) & **Manrope** (body & metadata)
- **Zero Dependencies:** No bundler, npm packages, or backend required

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/luy-virak/NEAK-SANGKETT.git
cd NEAK-SANGKETT
```

### 2. Run Locally

Choose any option below — no installation needed:

- **Open directly in your browser:**
  Double-click `index.html` to launch it immediately.
- **Run with Node.js:**
  ```bash
  npx serve .
  ```
- **Run with Python:**
  ```bash
  python -m http.server 8000
  ```
  Then visit `http://localhost:8000`.
- **VS Code Live Server:**
  Right-click `index.html` and select **Open with Live Server**.

---

## Features

- **Curated Discovery:** Featured spotlight, Top Rated Today rankings, and a scrollable Upcoming Releases carousel
- **Rich Movie Detail Pages:** Dynamic `?movie=<slug>` routing with backdrops, technical specifications, trivia notes, cast cards, and editorial perspectives
- **Live Search & Archive Filtering:** Instant search across titles, cast, and studios, plus filters for release year, minimum rating, studio, and genre chips
- **Editorial News:** Industry intel and feature cards
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile with slide-over filter and navigation drawers

---

## Project Structure

```text
neak-sangkett-detail/
├── index.html             # Homepage & archive search
├── movie-detail.html      # Dynamic movie detail template
├── css/
│   ├── tokens.css         # Design tokens (palette, fonts, radii, motion)
│   ├── base.css           # Reset, typography, shared topbar, buttons & footer
│   ├── home.css           # Homepage sections & archive filter styles
│   └── detail.css         # Movie detail page styles
├── js/
│   ├── nav.js             # Shared mobile navigation & header search
│   ├── movies-data.js     # Movie catalog data (MOVIE_LIBRARY)
│   ├── home.js            # Carousel, live search & archive filter logic
│   └── movie-detail.js    # Dynamic detail page renderer
├── assets/                # Movie posters and editorial images
└── README.md              # Project documentation
```

---

## How to Use & Customize

This project is open source — feel free to use it for learning, portfolios, or as a starter template for your own movie database:

1. **Add or edit movies:** Update the `window.MOVIE_LIBRARY` object in `js/movies-data.js` and add matching cards in `index.html`.
2. **Customize the theme:** Change colors, typography, spacing, or border radii in one place inside `css/tokens.css`.
3. **Swap assets:** Place your own poster or editorial images in `assets/` and update their paths in `index.html` and `js/movies-data.js`.

---

## Contributing

Contributions, bug reports, and feature ideas are welcome!

1. **Fork** the repository on GitHub
2. Create a feature branch (`git checkout -b feat/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to your branch (`git push origin feat/your-feature`)
5. Open a **Pull Request**

---

## Support This Project

If you find **Neak Sangkett** helpful or inspiring, you can support the project by:

- **Giving it a ⭐ Star on GitHub:** [github.com/luy-virak/NEAK-SANGKETT](https://github.com/luy-virak/NEAK-SANGKETT)
- **Sharing** the repository with friends or fellow developers
- **Opening an issue** with feedback or suggestions for future improvements

---

## License

This project is open source and available for educational and personal use.
