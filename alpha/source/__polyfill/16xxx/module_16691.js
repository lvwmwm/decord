// Module ID: 16691
// Function ID: 16692
// Dependencies: []
// Exports: shouldPolyfill

// Module 16691

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
