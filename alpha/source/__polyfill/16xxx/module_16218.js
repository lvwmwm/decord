// Module ID: 16218
// Function ID: 16219
// Dependencies: []
// Exports: shouldPolyfill

// Module 16218

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
