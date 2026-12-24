// Module ID: 9164
// Function ID: 9165
// Dependencies: [9160, 9161, 9162, 5558, 9152]

// Module 9164
import normalizeColor2 from "normalizeColor" /* 9152 */;
import _mod9160 from "module_9160" /* 9160 */;
import normalizeColor3 from "normalizeColor" /* 9161 */;
import merged22 from "merged2" /* 9162 */;
import "module_5558";
import module_5558_mod from "module_5558" /* 5558 */;

let module_5558;
const obj = { resizeMode: module_5558.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5558.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5558.number, borderRadius: module_5558.number, overflow: module_5558.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5558.number, overlayColor: module_5558.string, borderTopLeftRadius: module_5558.number, borderTopRightRadius: module_5558.number, borderBottomLeftRadius: module_5558.number, borderBottomRightRadius: module_5558.number };
const size = Object.assign(_mod9160);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5558 = module_5558_mod;

export default obj;
