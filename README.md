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

## Project Structure

```
Learn-Test2/
├── docs/requirements.md   requirements and specification
├── src/index.js           console hello world
├── src/server.js          browser hello world
├── public/index.html      web page
├── package.json           npm scripts
└── README.md
```
