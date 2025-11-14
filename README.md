# parser-l

A lightweight, modern JavaScript parser toolkit for turning text into structured data — fast, readable, and easy to extend.

> Beautiful, practical parsing utilities for small language grammars, DSLs, config formats and quick prototyping. Built with developer ergonomics and performance in mind. Live demo: https://parser-l.vercel.app

Table of Contents
- [About](#about)
- [Features](#features)
- [Demo](#demo)
- [Quick Start](#quick-start)
- [Usage](#usage)
  - [Node.js (example)](#nodejs-example)
  - [Browser (example)](#browser-example)
  - [CLI (if provided)](#cli-if-provided)
- [Core API](#core-api)
- [Configuration & Extensibility](#configuration--extensibility)
- [Development](#development)
- [Contributing](#contributing)
- [Roadmap](#roadmap)
- [License & Contact](#license--contact)
- [Acknowledgements](#acknowledgements)

About
-----
parser-l is a compact JavaScript library that helps you parse text into structured representations (ASTs, token streams, or custom objects). It aims to be

- simple to understand and integrate,
- easy to extend with grammar rules or plugins,
- usable both in Node and the browser,
- friendly for quick prototyping and production usage.

Features
--------
- Small, focused API surface for common parsing tasks.
- Pluggable tokenizers and rule layers.
- Produces easy-to-traverse ASTs (or other user-defined output).
- Works in Node.js and browser environments.
- Example-driven documentation and an interactive demo.

Demo
----
A live interactive demo is hosted at:
https://parser-l.vercel.app

Use the demo to try sample grammars and see the parsed output immediately.

Quick Start
-----------
Requirements
- Node.js >= 14 (recommended)
- npm or yarn

Install
```bash
# From npm (if published)
npm install parser-l

# Or from local clone (dev)
git clone https://github.com/RUTUPARNk/parser-l.git
cd parser-l
npm install
```

Run the demo locally
```bash
npm run dev
# or
npm start
```

Core API
--------------------
- createParser(options) — create and configure a parser instance.
- parser.parse(source) — parse input text and return an AST or result object.
- parser.tokenize(source) — (optional) return tokens only.
- parser.extend(rules) — add or override grammar rules / handlers.

Configuration & Extensibility
---------------------------
parser-l is designed to be extended. Typical extension points:
- Tokenizer: swap a tokenizer for different lexing behavior.
- Grammar: provide grammar rules as declarative patterns or functions.
- Plugins: attach transforms or walkers that run on the produced AST.

Development
-----------
Local development workflow
```bash
# install deps
npm ci

# run tests
npm test

# run dev server / demo
npm run dev

# build production bundle
npm run build
```

Testing
- Unit tests and integration tests should live under /test or /__tests__.
- Use `npm test` to run the test suite.

Contributing
------------
Contributions are welcome! If you'd like to help:
1. Open an issue describing the feature or bug.
2. Fork the repo and create a branch: `git checkout -b feat/new-thing`.
3. Make your changes with clear commits.
4. Add or update tests and documentation.
5. Open a pull request describing your changes.

Please follow conventional commits and keep PRs focused.

Roadmap
-------
Planned improvements:
- Additional pre-built grammars for common formats (CSV, simple math, tiny-DSLs).
- Plugin system for transforms and code generation.
- More extensive demo grammars and interactive playground features.

License & Contact
-----------------
This repository is currently private. Add a license file (e.g. MIT) to make the intended license explicit.

Maintainer: RUTUPARNk — https://github.com/RUTUPARNk

Acknowledgements
----------------
Thanks to the open-source parsing and compiler communities for inspiration and patterns.