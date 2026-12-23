// Module ID: 16693
// Function ID: 16694
// Dependencies: []
// Exports: shouldPolyfill

// Module 16693

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
