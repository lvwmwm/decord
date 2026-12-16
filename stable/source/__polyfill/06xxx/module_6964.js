// Module ID: 6964
// Function ID: 6965
// Dependencies: []
// Exports: isFabricInstalled

// Module 6964

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
