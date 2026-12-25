// Module ID: 16704
// Function ID: 16705
// Dependencies: []
// Exports: shouldPolyfill

// Module 16704

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
