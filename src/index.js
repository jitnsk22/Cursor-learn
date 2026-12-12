// Console Hello World (F1) with optional custom name (F3).
// Prints a greeting to the terminal and exits with code 0.
//
// Usage:
//   npm start            -> Hello, World!
//   npm start -- Bob     -> Hello, Bob!

// The first command-line argument is the name; defaults to "World" if none is given.
const name = process.argv[2] || 'World';

console.log(`Hello, ${name}!`);
