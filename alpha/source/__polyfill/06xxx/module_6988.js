// Module ID: 6988
// Function ID: 6989
// Dependencies: []
// Exports: isFabricInstalled

// Module 6988

export function isFabricInstalled() {
  let prop;
  if (global != null) {
    prop = global.nativeFabricUIManager;
  }
  return null != prop;
}
