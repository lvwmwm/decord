// Module ID: 16703
// Function ID: 16704
// Dependencies: []
// Exports: shouldPolyfill

// Module 16703

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
