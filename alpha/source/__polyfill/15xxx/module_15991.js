// Module ID: 15991
// Function ID: 15992
// Dependencies: []
// Exports: shouldPolyfill

// Module 15991

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
