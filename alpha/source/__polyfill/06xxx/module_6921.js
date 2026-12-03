// Module ID: 6921
// Function ID: 6922
// Dependencies: []
// Exports: isFabricInstalled

// Module 6921

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
