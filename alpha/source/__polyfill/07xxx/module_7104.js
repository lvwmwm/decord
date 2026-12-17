// Module ID: 7104
// Function ID: 7105
// Dependencies: []
// Exports: isFabricInstalled

// Module 7104

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
