// Module ID: 15778
// Function ID: 15779
// Dependencies: []
// Exports: shouldPolyfill

// Module 15778

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
