// Module ID: 16119
// Function ID: 16120
// Dependencies: []
// Exports: shouldPolyfill

// Module 16119

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
