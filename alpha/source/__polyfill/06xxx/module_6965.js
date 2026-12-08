// Module ID: 6965
// Function ID: 6966
// Dependencies: []
// Exports: isFabricInstalled

// Module 6965

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
