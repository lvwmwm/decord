// Module ID: 1725
// Function ID: 1726
// Name: logger
// Dependencies: []

// Module 1725 (logger)
const obj = {
  warn(arg0) {
    console.warn("[Worklets] " + arg0);
  },
  error(arg0) {
    console.error("[Worklets] " + arg0);
  }
};

export const logger = obj;
