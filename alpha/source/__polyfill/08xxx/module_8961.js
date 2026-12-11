// Module ID: 8961
// Function ID: 8962
// Dependencies: [8957, 8958, 8959, 5278, 8949]

// Module 8961
import normalizeColor2 from "normalizeColor" /* 8949 */;
import _mod8957 from "module_8957" /* 8957 */;
import normalizeColor3 from "normalizeColor" /* 8958 */;
import merged22 from "merged2" /* 8959 */;
import "module_5278";
import module_5278_mod from "module_5278" /* 5278 */;

let module_5278;
const obj = { resizeMode: module_5278.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5278.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5278.number, borderRadius: module_5278.number, overflow: module_5278.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5278.number, overlayColor: module_5278.string, borderTopLeftRadius: module_5278.number, borderTopRightRadius: module_5278.number, borderBottomLeftRadius: module_5278.number, borderBottomRightRadius: module_5278.number };
const size = Object.assign(_mod8957);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5278 = module_5278_mod;

export default obj;
