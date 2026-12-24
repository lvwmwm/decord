// Module ID: 1730
// Function ID: 1731
// Name: logger
// Dependencies: []

// Module 1730 (logger)
const obj = {
  warn(arg0) {
    console.warn("[Worklets] " + arg0);
  },
  error(arg0) {
    console.error("[Worklets] " + arg0);
  }
};

export const logger = obj;
