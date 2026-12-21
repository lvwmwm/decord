// Module ID: 16568
// Function ID: 16569
// Dependencies: []
// Exports: shouldPolyfill

// Module 16568

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
