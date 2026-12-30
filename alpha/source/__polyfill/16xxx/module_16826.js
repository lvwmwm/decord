// Module ID: 16826
// Function ID: 16827
// Dependencies: []
// Exports: shouldPolyfill

// Module 16826

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
