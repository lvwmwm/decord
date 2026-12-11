// Module ID: 7018
// Function ID: 7019
// Dependencies: []
// Exports: isFabricInstalled

// Module 7018

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
