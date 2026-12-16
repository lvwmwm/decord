// Module ID: 7089
// Function ID: 7090
// Dependencies: []
// Exports: isFabricInstalled

// Module 7089

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
