// Module ID: 7184
// Function ID: 7185
// Dependencies: []
// Exports: isFabricInstalled

// Module 7184

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
