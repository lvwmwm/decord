// Module ID: 16062
// Function ID: 16063
// Dependencies: []
// Exports: shouldPolyfill

// Module 16062

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
