// Module ID: 16712
// Function ID: 16713
// Dependencies: []
// Exports: shouldPolyfill

// Module 16712

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
