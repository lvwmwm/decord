// Module ID: 5356
// Function ID: 5357
// Dependencies: []
// Exports: isFabricInstalled

// Module 5356

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
