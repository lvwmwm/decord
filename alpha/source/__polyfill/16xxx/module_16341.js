// Module ID: 16341
// Function ID: 16342
// Dependencies: []
// Exports: shouldPolyfill

// Module 16341

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
