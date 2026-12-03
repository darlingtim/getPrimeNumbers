# getPrimeNumbers

A Node.js prime number generator built with Test-Driven Development (TDD) using Mocha and Chai, accompanied by a lightweight HTTP server and web interface for running `getPrimes(n)` and executing the test suite.

## Overview

`getPrimes(n)` takes an input `n` and returns a comma-separated string of all prime numbers between `0` and `n`, along with explicit handling for `0`, `1`, negative numbers, and non-numeric inputs.

## Project Structure

```text
.
├── code test/
│   └── getPrimeCodeTesting.js   # Mocha & Chai test suite (14 test cases)
├── my codes/
│   └── getprimes.js             # Core getPrimes(n) implementation
├── public/
│   └── index.html               # Browser UI for running getPrimes and tests
├── server.js                    # Node.js HTTP server (port 3000)
├── package.json                 # Project metadata, scripts, and devDependencies
└── README.md
```

## Prerequisites

- **Node.js** (v18+ / v22 recommended)
- **npm**

## Installation

Install the development dependencies (`mocha` and `chai`):

```bash
npm install
```

## Running the Application

Start the HTTP server (listens on `0.0.0.0:3000` by default, or `process.env.PORT`):

```bash
npm run dev
```

Or:

```bash
npm start
```

Then open `http://localhost:3000` in your browser to:
- Enter a value for `n` and run `getPrimes(n)` interactively.
- Trigger the Mocha & Chai test suite directly from the UI.

## Running Tests & Checks

Run the Mocha and Chai unit test suite:

```bash
npm test
```

Run syntax validation across all JavaScript source files:

```bash
npm run lint
npm run build
```

## Function Behavior (`getPrimes(n)`)

Exported from `my codes/getprimes.js`:

```js
const getPrimes = require('./my codes/getprimes');
```

| Input `n` | Return Value |
| :--- | :--- |
| Number `> 1` (e.g. `21`) | Comma-separated prime numbers from `2` to `n` (e.g. `"2,3,5,7,11,13,17,19"`) |
| `0` | `"enter a number greater than 0"` |
| `1` | `"is not a prime number"` |
| Negative number (e.g. `-2`) | `RangeError('enter a positive number')` |
| Non-numeric / missing input (e.g. `"timothy"`, `""`, `[]`, `undefined`) | `RangeError('non-numeric characters are not accepted')` |

### Test Coverage

`code test/getPrimeCodeTesting.js` verifies 14 scenarios across five groups:
- Values less than `0` (`-2`, `-2000`, `-65`, `-300`)
- Non-numeric or empty inputs (`"timothy"`, `""`, `[]`, `undefined`)
- Zero inputs (`0`, `00`)
- Unity inputs (`1`, `01`)
- Prime ranges greater than `1` (`2`, `05`, `21`)

## HTTP API Endpoints

`server.js` exposes the following endpoints using Node.js's built-in `http` module:

- `GET /` — Serves `public/index.html`.
- `GET /api/primes?n=<value>` — Parses `n` (converting finite numeric strings to `Number`, preserving non-numeric strings, and treating empty/omitted `n` as `undefined`), invokes `getPrimes`, and returns JSON:
  ```json
  {
    "input": "21",
    "result": "2,3,5,7,11,13,17,19",
    "isError": false
  }
  ```
- `GET /api/test` — Executes `code test/getPrimeCodeTesting.js` with Mocha and returns JSON:
  ```json
  {
    "exitCode": 0,
    "output": "..."
  }
  ```
- `GET /health` — Health check returning `{ "status": "ok" }`.

## License

ISC — Timothy Ododo
