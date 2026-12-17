// Module ID: 16380
// Function ID: 16381
// Dependencies: []
// Exports: shouldPolyfill

// Module 16380

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
