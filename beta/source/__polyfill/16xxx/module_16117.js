// Module ID: 16117
// Function ID: 16118
// Dependencies: []
// Exports: shouldPolyfill

// Module 16117

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
