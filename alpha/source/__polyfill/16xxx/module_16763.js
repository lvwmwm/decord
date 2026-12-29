// Module ID: 16763
// Function ID: 16764
// Dependencies: []
// Exports: shouldPolyfill

// Module 16763

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
