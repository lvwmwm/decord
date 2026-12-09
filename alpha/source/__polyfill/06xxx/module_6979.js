// Module ID: 6979
// Function ID: 6980
// Dependencies: []
// Exports: isFabricInstalled

// Module 6979

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
