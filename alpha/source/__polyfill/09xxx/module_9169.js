// Module ID: 9169
// Function ID: 9170
// Dependencies: [9165, 9166, 9167, 5560, 9157]

// Module 9169
import normalizeColor2 from "normalizeColor" /* 9157 */;
import _mod9165 from "module_9165" /* 9165 */;
import normalizeColor3 from "normalizeColor" /* 9166 */;
import merged22 from "merged2" /* 9167 */;
import "module_5560";
import module_5560_mod from "module_5560" /* 5560 */;

let module_5560;
const obj = { resizeMode: module_5560.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5560.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5560.number, borderRadius: module_5560.number, overflow: module_5560.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5560.number, overlayColor: module_5560.string, borderTopLeftRadius: module_5560.number, borderTopRightRadius: module_5560.number, borderBottomLeftRadius: module_5560.number, borderBottomRightRadius: module_5560.number };
const size = Object.assign(_mod9165);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5560 = module_5560_mod;

export default obj;
