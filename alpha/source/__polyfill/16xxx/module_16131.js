// Module ID: 16131
// Function ID: 16132
// Dependencies: []
// Exports: shouldPolyfill

// Module 16131

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
