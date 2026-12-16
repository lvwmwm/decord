// Module ID: 9053
// Function ID: 9054
// Dependencies: [9049, 9050, 9051, 5350, 9041]

// Module 9053
import normalizeColor2 from "normalizeColor" /* 9041 */;
import _mod9049 from "module_9049" /* 9049 */;
import normalizeColor3 from "normalizeColor" /* 9050 */;
import merged22 from "merged2" /* 9051 */;
import "module_5350";
import module_5350_mod from "module_5350" /* 5350 */;

let module_5350;
const obj = { resizeMode: module_5350.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5350.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5350.number, borderRadius: module_5350.number, overflow: module_5350.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5350.number, overlayColor: module_5350.string, borderTopLeftRadius: module_5350.number, borderTopRightRadius: module_5350.number, borderBottomLeftRadius: module_5350.number, borderBottomRightRadius: module_5350.number };
const size = Object.assign(_mod9049);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5350 = module_5350_mod;

export default obj;
