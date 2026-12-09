// Module ID: 6962
// Function ID: 6963
// Dependencies: []
// Exports: isFabricInstalled

// Module 6962

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
