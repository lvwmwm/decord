// Module ID: 8925
// Function ID: 8926
// Dependencies: [8921, 8922, 8923, 5244, 8913]

// Module 8925
import normalizeColor2 from "normalizeColor" /* 8913 */;
import _mod8921 from "module_8921" /* 8921 */;
import normalizeColor3 from "normalizeColor" /* 8922 */;
import merged22 from "merged2" /* 8923 */;
import "module_5244";
import module_5244_mod from "module_5244" /* 5244 */;

let module_5244;
const obj = { resizeMode: module_5244.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5244.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5244.number, borderRadius: module_5244.number, overflow: module_5244.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5244.number, overlayColor: module_5244.string, borderTopLeftRadius: module_5244.number, borderTopRightRadius: module_5244.number, borderBottomLeftRadius: module_5244.number, borderBottomRightRadius: module_5244.number };
const size = Object.assign(_mod8921);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5244 = module_5244_mod;

export default obj;
