// Module ID: 16861
// Function ID: 16862
// Dependencies: []
// Exports: shouldPolyfill

// Module 16861

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
