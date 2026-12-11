// Module ID: 8972
// Function ID: 8973
// Dependencies: [8968, 8969, 8970, 5282, 8960]

// Module 8972
import normalizeColor2 from "normalizeColor" /* 8960 */;
import _mod8968 from "module_8968" /* 8968 */;
import normalizeColor3 from "normalizeColor" /* 8969 */;
import merged22 from "merged2" /* 8970 */;
import "module_5282";
import module_5282_mod from "module_5282" /* 5282 */;

let module_5282;
const obj = { resizeMode: module_5282.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5282.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5282.number, borderRadius: module_5282.number, overflow: module_5282.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5282.number, overlayColor: module_5282.string, borderTopLeftRadius: module_5282.number, borderTopRightRadius: module_5282.number, borderBottomLeftRadius: module_5282.number, borderBottomRightRadius: module_5282.number };
const size = Object.assign(_mod8968);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5282 = module_5282_mod;

export default obj;
