// Module ID: 7019
// Function ID: 7020
// Dependencies: []
// Exports: isFabricInstalled

// Module 7019

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
