// Module ID: 16503
// Function ID: 16504
// Dependencies: []
// Exports: shouldPolyfill

// Module 16503

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
