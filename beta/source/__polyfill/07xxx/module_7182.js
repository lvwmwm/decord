// Module ID: 7182
// Function ID: 7183
// Dependencies: []
// Exports: isFabricInstalled

// Module 7182

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
