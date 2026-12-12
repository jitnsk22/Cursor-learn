# Hello World – Product Requirements & Software Specification

| Field        | Value                              |
| ------------ | ---------------------------------- |
| Project      | Learn-Test2 – Hello World          |
| Version      | 0.1 (Draft)                        |
| Status       | **Approved** (2026-12-12)          |
| Owner        | abhijitd@amdocs.com                |
| Last updated | 2026-12-12                         |

---

## 1. Overview

A minimal, beginner-friendly project that displays a "Hello, World!" greeting. Its purpose is to practice the basic workflow: project setup, running code, and Git version control (branches and commits).

## 2. Goals

- Deliver a working "Hello, World!" program that runs with one command.
- Keep the codebase small enough to read and understand in a few minutes.
- Use a stack that is easy to install and learn.

## 3. Non-Goals

- No database, user accounts, or authentication.
- No external APIs or third-party services.
- No production deployment, CI/CD, or hosting.

## 4. Users

| User         | Description                                      |
| ------------ | ------------------------------------------------ |
| Learner (you) | Wants to practice running a project and using Git. |

## 5. Tech Stack

| Layer        | Choice                         | Reason                                         |
| ------------ | ------------------------------ | ---------------------------------------------- |
| Runtime      | Node.js (v26.x LTS, installed) | Already installed; simple to run from terminal |
| Language     | JavaScript                     | Most common beginner-friendly language          |
| Web (opt.)   | Plain HTML + CSS               | No framework to learn                          |
| Package mgr. | npm (installed)                | Standard for Node.js projects                  |
| Version ctrl | Git (installed)                | Already initialized in this repo               |

## 6. Features

### F1 – Console Hello World (Must Have)

- Running `npm start` prints `Hello, World!` to the terminal.
- Output is exactly `Hello, World!` followed by a newline.

### F2 – Browser Hello World (Should Have)

- Running `npm run web` starts a local server.
- Opening `http://localhost:3000` shows a web page with the heading `Hello, World!`.
- The page has a simple, centered layout and a readable font.

### F3 – Custom Name Greeting (Could Have)

- Accepts a name as a command-line argument, e.g. `npm start -- Abhijit`.
- Output: `Hello, Abhijit!`.
- If no name is given, falls back to `World`.

## 7. Functional Requirements

| ID    | Requirement                                                              | Priority    |
| ----- | ------------------------------------------------------------------------ | ----------- |
| FR-1  | The app prints `Hello, World!` to stdout when started with `npm start`.  | Must Have   |
| FR-2  | The app exits with code `0` after printing.                              | Must Have   |
| FR-3  | The web server listens on port `3000` by default.                        | Should Have |
| FR-4  | The root URL `/` returns an HTML page containing `Hello, World!`.        | Should Have |
| FR-5  | Non-root URLs return a `404` page.                                       | Should Have |
| FR-6  | A name argument changes the greeting to `Hello, <name>!`.                | Could Have  |

## 8. Non-Functional Requirements

| ID    | Requirement                                                                  |
| ----- | ---------------------------------------------------------------------------- |
| NFR-1 | Setup requires only Node.js and npm; no other tools.                         |
| NFR-2 | Total source code is under 100 lines (excluding `package.json` and docs).    |
| NFR-3 | Runs on Windows, macOS, and Linux.                                           |
| NFR-4 | Code includes comments explaining each part, for learning purposes.          |
| NFR-5 | No runtime dependencies beyond Node.js built-in modules.                     |

## 9. Proposed Project Structure

```
Learn-Test2/
├── docs/
│   └── requirements.md     <- this document
├── src/
│   ├── index.js            <- console hello world (F1, F3)
│   └── server.js           <- browser hello world (F2)
├── public/
│   └── index.html          <- web page (F2)
├── package.json            <- scripts: start, web
└── README.md               <- how to run the project
```

## 10. Commands

| Command            | Result                                   |
| ------------------ | ---------------------------------------- |
| `npm start`        | Prints `Hello, World!` in the terminal   |
| `npm start -- Bob` | Prints `Hello, Bob!`                     |
| `npm run web`      | Starts the server at `http://localhost:3000` |

## 11. Acceptance Criteria

- [ ] `npm start` prints `Hello, World!` and exits with code 0.
- [ ] `npm start -- <name>` prints `Hello, <name>!`.
- [ ] `npm run web` serves the page at `http://localhost:3000`.
- [ ] The web page shows `Hello, World!` as its main heading.
- [ ] Visiting an unknown URL returns a 404 response.
- [ ] No external packages are installed.

## 12. Git Workflow

- Work on `master` for the initial setup.
- Put each feature (F1, F2, F3) on its own branch, e.g. `feature/console-hello`, `feature/web-hello`, merged into `master` when done.
- Use one commit per completed feature with a clear message.

## 13. Open Questions (for your approval)

1. Is Node.js with plain HTML/CSS acceptable, or do you prefer another stack (e.g. Python)?
2. Should F2 (browser page) be included in the first version, or only the console app?
3. Should F3 (custom name) be included now, or kept for later?
4. Is the default port `3000` acceptable?

**Decision (2026-12-12):** Approved with the defaults above: Node.js with plain HTML/CSS, F1 through F3 all included, port `3000`.

## 14. Approval

| Role     | Name | Decision (Approve / Changes needed) | Date |
| -------- | ---- | ----------------------------------- | ---- |
| Owner    | abhijitd | Approve                         | 2026-12-12 |
