// Module ID: 16847
// Function ID: 16848
// Dependencies: []
// Exports: shouldPolyfill

// Module 16847

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
