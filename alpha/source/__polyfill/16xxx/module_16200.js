// Module ID: 16200
// Function ID: 16201
// Dependencies: []
// Exports: shouldPolyfill

// Module 16200

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
