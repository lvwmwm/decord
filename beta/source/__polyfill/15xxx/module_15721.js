// Module ID: 15721
// Function ID: 15722
// Dependencies: []
// Exports: shouldPolyfill

// Module 15721

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
