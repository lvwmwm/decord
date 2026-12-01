// Module ID: 5299
// Function ID: 5300
// Dependencies: []
// Exports: isFabricInstalled

// Module 5299

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
