# Reciper42

A simple way to discover recipes and keep your cooking ideas organised.

## Overview

Ever found yourself staring at the fridge, wondering what to cook? Reciper42 aims to make that a little easier.

Reciper42 is a React-based web application developed as part of a front-end web development practical assignment. It focuses on browsing recipes, viewing their details, and managing a personal recipe collection through basic CRUD operations.

> **Note:** This project is under active development. Its features, architecture, and deployment configuration may evolve as development progresses.

## Previews

*Screenshots will be added once the interface is ready.*

## Planned Features

- Browse recipes and explore their details, including names, cuisines, and ingredients.
- View individual recipe details.
- Add new recipes.
- Edit existing recipes.
- Delete recipes.
- Navigate between application pages using React Router DOM.

## Technologies

- React
- Vite
- React Router DOM
- JavaScript (ES Modules)
- HTML5
- CSS3
- Remix Icon React
- DummyJSON REST API
- ESLint
- GitHub Actions

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       ├── deploy.yml
│       └── integrate.yml
├── public/
│   └── favicon.ico
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── assets/
│   │   ├── css/
│   │   ├── fonts/
│   │   │   └── Baloo_Bhaijaan_2/
│   │   └── images/
│   └── components/
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── LICENSE
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js (v20.19+ or v22.12+).
- npm.
- A modern web browser.
- A code editor of your choice.

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/ababdelo/reciper42.git
   cd reciper42
   ```

2. **Install dependencies:**

   ```bash
   npm ci
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

4. **Open the application:**

   Vite will display the local development URL in your terminal. Open it in your preferred browser to access the application.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Build the production application |
| `npm run preview` | Preview the production build locally |

## API Reference

Reciper42 uses the [DummyJSON Recipes API](https://dummyjson.com/docs/recipes) as its data source.

**Base URL:** `https://dummyjson.com`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/recipes` | Retrieve the recipe collection |
| GET | `/recipes/{id}` | Retrieve a specific recipe |
| POST | `/recipes/add` | Add a recipe |
| PUT | `/recipes/{id}` | Update an existing recipe |
| DELETE | `/recipes/{id}` | Delete a recipe |

**Note:** DummyJSON simulates write operations. POST, PUT, and DELETE requests return example responses but do not permanently modify the server's data.

## Branch Workflow

The project follows a branch-based development workflow:

- `dev` is the primary development and integration branch.
- `main` is the production branch.
- Feature branches are created from `dev` for individual tasks and improvements.
- Changes are submitted through pull requests targeting `dev`.
- Once reviewed and integrated, changes can be promoted from `dev` to `main` through a pull request.

GitHub Actions handles continuous integration by running ESLint and production builds on pushes and pull requests targeting `dev` and `main`.

The deployment workflow builds and publishes the application to GitHub Pages when changes are pushed to `main`. It can also be triggered manually.

## Contributing

Contributions and suggestions are welcome.

1. Create a feature branch from `dev`.
2. Implement your changes.
3. Commit and push your branch.
4. Open a pull request targeting `dev`.
5. Request a review and address any feedback.
6. Merge your changes after approval.

## Acknowledgements

- [React](https://react.dev/) for the UI library.
- [Vite](https://vite.dev/) for the development environment and build tooling.
- [DummyJSON](https://dummyjson.com/) for providing the Recipes REST API.
- [Baloo Bhaijaan 2](https://fonts.google.com/specimen/Baloo+Bhaijaan+2) for the typeface used in the project.
- [Remix Icon](https://remixicon.com/) for the icon library.
- [Icons8](https://icons8.com/) for visual assets.
- [Storyset](https://storyset.com/) for illustrations.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

Third-party assets retain their respective licences. In particular, Baloo Bhaijaan 2 is distributed under the SIL Open Font License 1.1, included with the font files.