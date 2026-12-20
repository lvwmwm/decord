// Module ID: 16563
// Function ID: 16564
// Dependencies: []
// Exports: shouldPolyfill

// Module 16563

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
