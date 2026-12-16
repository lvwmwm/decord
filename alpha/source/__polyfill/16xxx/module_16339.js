// Module ID: 16339
// Function ID: 16340
// Dependencies: []
// Exports: shouldPolyfill

// Module 16339

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
