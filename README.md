# tediousservi-utils

`tediousservi-utils` is a lightweight, high-performance Node.js utility library designed for automating repetitive mouse tasks. It provides a robust interface for cross-platform click emulation, ensuring precision and stability for automated workflows.

## Features

*   **Jitter-Free Input:** Optimized event loop integration to prevent input lag during high-frequency execution cycles.
*   **Coordinate Precision:** Supports both absolute screen positioning and relative element-based clicking.
*   **Customizable Intervals:** Configurable click delay and humanized randomization settings to mimic organic patterns.
*   **Zero-Dependency Core:** Built with minimal overhead, focusing on stability and compatibility with standard JS environments.

## Installation

Ensure you have [Node.js](https://nodejs.org/) installed, then add the package to your project:

```bash
npm install tediousservi-utils
# OR
yarn add tediousservi-utils
```

## Usage

This utility allows you to define click sequences programmatically. Below is a basic example of an automated clicker set to trigger every 500ms at specific screen coordinates.

```javascript
const { AutoClicker } = require('tediousservi-utils');

const clicker = new AutoClicker({
  interval: 500,
  randomize: true
});

// Start clicking at x: 500, y: 750
clicker.start(500, 750);

// Stop after 10 seconds
setTimeout(() => {
  clicker.stop();
}, 10000);
```

## Requirements
*   **OS:** Windows 10+, macOS 11+, or Linux (X11).
*   **Runtime:** Node.js v14.0.0 or higher.
*   **Permissions:** Depending on your OS, the process may require Accessibility permissions (macOS) or Administrative privileges (Windows) to simulate input.

## License

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.