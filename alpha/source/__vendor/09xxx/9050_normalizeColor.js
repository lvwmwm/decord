// Module ID: 9050
// Function ID: 9051
// Name: normalizeColor
// Dependencies: [9041, 5350]

// Module 9050 (normalizeColor)
import normalizeColor from "normalizeColor" /* 9041 */;
import module_5350_mod from "module_5350" /* 5350 */;

let module_5350;
let size;
const obj = { shadowColor: normalizeColor, shadowOffset: module_5350.shape(size), shadowOpacity: module_5350.number, shadowRadius: module_5350.number };
module_5350 = module_5350_mod;
size = { width: module_5350.number, height: module_5350.number };

export default obj;
