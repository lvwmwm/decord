// Module ID: 10894
// Function ID: 10895
// Name: processFonts
// Dependencies: [26]
// Exports: processFonts

// Module 10894 (processFonts)
import _modDef26 from "module_26" /* 26 */;


export function processFonts(items3) {
  const fontFamily = _modDef26.fontFamily;
  let _process;
  if (fontFamily != null) {
    _process = fontFamily.process;
  }
  let mapped = items3;
  if (typeof _process === "function") {
    mapped = items3.map(_process);
  }
  return mapped;
}
