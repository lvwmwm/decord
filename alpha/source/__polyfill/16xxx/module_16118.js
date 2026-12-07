// Module ID: 16118
// Function ID: 16119
// Dependencies: []
// Exports: shouldPolyfill

// Module 16118

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
