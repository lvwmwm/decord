// Module ID: 16246
// Function ID: 16247
// Dependencies: []
// Exports: shouldPolyfill

// Module 16246

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
