// Module ID: 8909
// Function ID: 8910
// Dependencies: [8905, 8906, 8907, 5230, 8897]

// Module 8909
import normalizeColor2 from "normalizeColor" /* 8897 */;
import _mod8905 from "module_8905" /* 8905 */;
import normalizeColor3 from "normalizeColor" /* 8906 */;
import merged22 from "merged2" /* 8907 */;
import "module_5230";
import module_5230_mod from "module_5230" /* 5230 */;

let module_5230;
const obj = { resizeMode: module_5230.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5230.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5230.number, borderRadius: module_5230.number, overflow: module_5230.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5230.number, overlayColor: module_5230.string, borderTopLeftRadius: module_5230.number, borderTopRightRadius: module_5230.number, borderBottomLeftRadius: module_5230.number, borderBottomRightRadius: module_5230.number };
const size = Object.assign(_mod8905);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5230 = module_5230_mod;

export default obj;
