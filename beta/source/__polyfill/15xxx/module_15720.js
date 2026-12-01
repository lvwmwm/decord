// Module ID: 15720
// Function ID: 15721
// Dependencies: []
// Exports: shouldPolyfill

// Module 15720

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
