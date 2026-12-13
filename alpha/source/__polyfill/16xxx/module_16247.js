// Module ID: 16247
// Function ID: 16248
// Dependencies: []
// Exports: shouldPolyfill

// Module 16247

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
