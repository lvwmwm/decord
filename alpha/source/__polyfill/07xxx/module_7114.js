// Module ID: 7114
// Function ID: 7115
// Dependencies: []
// Exports: isFabricInstalled

// Module 7114

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
