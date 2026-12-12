# Learn-Test2

A small Hello World project for practicing Node.js and Git.

Requirements and specification: [docs/requirements.md](docs/requirements.md)

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer). No other tools are needed.

## Run

Console greeting:

```powershell
npm start              # prints: Hello, World!
npm start -- Bob       # prints: Hello, Bob!
```

Browser greeting:

```powershell
npm run web            # then open http://localhost:3000
```

Press `Ctrl+C` in the terminal to stop the web server.

## CI/CD Plan (GitHub & GitHub Actions)

This project uses a simple **CI/CD** workflow to practice branches, Pull Requests, and automated checks:

- **CI (Continuous Integration):** Automatically runs checks (`npm start`, custom name greeting, and web server check) on every push and Pull Request using **GitHub Actions**.
- **CD (Continuous Delivery):** Keeps `master` always tested and ready to share/deploy after each merged Pull Request.

### Step-by-Step Sequence

1. **Create a feature branch** — e.g. `feature/cicd-pipeline` (keeps `master` clean while building).
2. **Add an automated test script** — add `npm test` in `package.json` so both you and GitHub Actions can verify the app in one command.
3. **Add GitHub Actions workflow** — create `.github/workflows/ci.yml` to run `npm test` on every push and Pull Request.
4. **Create & connect a GitHub repo** — add GitHub as the `origin` remote for this local repo.
5. **Push branches to GitHub** — push `master` first, then push `feature/cicd-pipeline`.
6. **Open a Pull Request (PR)** — create a PR from `feature/cicd-pipeline` → `master` on GitHub and watch the CI check run automatically.
7. **Merge the PR** — once the green checkmark appears, merge into `master` and pull the update locally.

## Project Structure

```
Learn-Test2/
├── .github/workflows/ci.yml  GitHub Actions CI pipeline (added in Step 3)
├── docs/requirements.md      requirements and specification
├── src/index.js              console hello world
├── src/server.js             browser hello world
├── public/index.html         web page
├── package.json              npm scripts
└── README.md
```
