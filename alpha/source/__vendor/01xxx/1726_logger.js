// Module ID: 1726
// Function ID: 1727
// Name: logger
// Dependencies: []

// Module 1726 (logger)
const obj = {
  warn(arg0) {
    console.warn("[Worklets] " + arg0);
  },
  error(arg0) {
    console.error("[Worklets] " + arg0);
  }
};

export const logger = obj;
