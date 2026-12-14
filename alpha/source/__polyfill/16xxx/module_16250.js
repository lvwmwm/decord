// Module ID: 16250
// Function ID: 16251
// Dependencies: []
// Exports: shouldPolyfill

// Module 16250

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
