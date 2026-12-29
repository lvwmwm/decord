// Module ID: 7185
// Function ID: 7186
// Dependencies: []
// Exports: isFabricInstalled

// Module 7185

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
