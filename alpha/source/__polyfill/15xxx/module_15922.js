// Module ID: 15922
// Function ID: 15923
// Dependencies: []
// Exports: shouldPolyfill

// Module 15922

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
