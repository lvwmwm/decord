// Module ID: 9166
// Function ID: 9167
// Dependencies: [9162, 9163, 9164, 5560, 9154]

// Module 9166
import normalizeColor2 from "normalizeColor" /* 9154 */;
import _mod9162 from "module_9162" /* 9162 */;
import normalizeColor3 from "normalizeColor" /* 9163 */;
import merged22 from "merged2" /* 9164 */;
import "module_5560";
import module_5560_mod from "module_5560" /* 5560 */;

let module_5560;
const obj = { resizeMode: module_5560.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5560.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5560.number, borderRadius: module_5560.number, overflow: module_5560.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5560.number, overlayColor: module_5560.string, borderTopLeftRadius: module_5560.number, borderTopRightRadius: module_5560.number, borderBottomLeftRadius: module_5560.number, borderBottomRightRadius: module_5560.number };
const size = Object.assign(_mod9162);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5560 = module_5560_mod;

export default obj;
