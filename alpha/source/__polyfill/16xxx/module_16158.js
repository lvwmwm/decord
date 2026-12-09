// Module ID: 16158
// Function ID: 16159
// Dependencies: []
// Exports: shouldPolyfill

// Module 16158

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
