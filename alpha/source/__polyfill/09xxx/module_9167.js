// Module ID: 9167
// Function ID: 9168
// Dependencies: [9163, 9164, 9165, 5560, 9155]

// Module 9167
import normalizeColor2 from "normalizeColor" /* 9155 */;
import _mod9163 from "module_9163" /* 9163 */;
import normalizeColor3 from "normalizeColor" /* 9164 */;
import merged22 from "merged2" /* 9165 */;
import "module_5560";
import module_5560_mod from "module_5560" /* 5560 */;

let module_5560;
const obj = { resizeMode: module_5560.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5560.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5560.number, borderRadius: module_5560.number, overflow: module_5560.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5560.number, overlayColor: module_5560.string, borderTopLeftRadius: module_5560.number, borderTopRightRadius: module_5560.number, borderBottomLeftRadius: module_5560.number, borderBottomRightRadius: module_5560.number };
const size = Object.assign(_mod9163);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5560 = module_5560_mod;

export default obj;
