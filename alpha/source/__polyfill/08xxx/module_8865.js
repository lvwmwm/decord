// Module ID: 8865
// Function ID: 8866
// Dependencies: [8861, 8862, 8863, 5195, 8853]

// Module 8865
import normalizeColor2 from "normalizeColor" /* 8853 */;
import _mod8861 from "module_8861" /* 8861 */;
import normalizeColor3 from "normalizeColor" /* 8862 */;
import merged22 from "merged2" /* 8863 */;
import "module_5195";
import module_5195_mod from "module_5195" /* 5195 */;

let module_5195;
const obj = { resizeMode: module_5195.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5195.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5195.number, borderRadius: module_5195.number, overflow: module_5195.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5195.number, overlayColor: module_5195.string, borderTopLeftRadius: module_5195.number, borderTopRightRadius: module_5195.number, borderBottomLeftRadius: module_5195.number, borderBottomRightRadius: module_5195.number };
const size = Object.assign(_mod8861);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5195 = module_5195_mod;

export default obj;
