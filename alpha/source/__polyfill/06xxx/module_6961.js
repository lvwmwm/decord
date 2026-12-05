// Module ID: 6961
// Function ID: 6962
// Dependencies: []
// Exports: isFabricInstalled

// Module 6961

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
