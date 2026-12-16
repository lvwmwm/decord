// Module ID: 1728
// Function ID: 1729
// Name: logger
// Dependencies: []

// Module 1728 (logger)
const obj = {
  warn(arg0) {
    console.warn("[Worklets] " + arg0);
  },
  error(arg0) {
    console.error("[Worklets] " + arg0);
  }
};

export const logger = obj;
