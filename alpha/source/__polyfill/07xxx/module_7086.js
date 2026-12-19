// Module ID: 7086
// Function ID: 7087
// Dependencies: []
// Exports: isFabricInstalled

// Module 7086

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
