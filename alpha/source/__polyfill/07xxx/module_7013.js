// Module ID: 7013
// Function ID: 7014
// Dependencies: []
// Exports: isFabricInstalled

// Module 7013

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
