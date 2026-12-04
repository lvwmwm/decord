// Module ID: 6986
// Function ID: 6987
// Dependencies: []
// Exports: isFabricInstalled

// Module 6986

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
