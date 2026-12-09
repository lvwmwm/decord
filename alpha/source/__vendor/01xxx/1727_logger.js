// Module ID: 1727
// Function ID: 1728
// Name: logger
// Dependencies: []

// Module 1727 (logger)
const obj = {
  warn(arg0) {
    console.warn("[Worklets] " + arg0);
  },
  error(arg0) {
    console.error("[Worklets] " + arg0);
  }
};

export const logger = obj;
