// Module ID: 16560
// Function ID: 16561
// Dependencies: []
// Exports: shouldPolyfill

// Module 16560

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
