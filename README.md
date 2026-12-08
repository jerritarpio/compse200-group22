# compse200-group22

[![Coverage Status](https://coveralls.io/repos/github/jerritarpio/compse200-group22/badge.svg?branch=main)](https://coveralls.io/github/jerritarpio/compse200-group22?branch=main)


### Configuration
* `babel.config.js` lets Jest understand modern JavaScript `import` and `export` statements.
* `package.json` and `package-lock.json` stores the project dependencies and configures `npm test` to run Jest with code coverage while ignoring internal files.

### Unit tests (tests/)
* Standard unit tests: `add.test.js`, `chunk.test.js`, `compact.test.js`, `defaultTo.test.js`, `filter.test.js`, `isEmpty.test.js`, `reduce.test.js`, and `upperFirst.test.js`
* checks normal inputs, empty values, and edge cases for the main utility functions.

* Pre planned tests: `ceil.planned.test.js` and `toNumber.planned.test.js`
* implement the manual test cases designed in the Phase 1 test plan.

* Tests that were AI generated: `ceil.ai.test.js` and `toNumber.ai.test.js`
* were created with GitHub Copilot to compare coverage and accuracy against the manual other tests

### How to run locally
```bash
npm install
npm test


Repo for course project :)
