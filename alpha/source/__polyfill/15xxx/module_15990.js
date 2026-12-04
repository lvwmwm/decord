// Module ID: 15990
// Function ID: 15991
// Dependencies: []
// Exports: shouldPolyfill

// Module 15990

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
