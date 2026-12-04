// Module ID: 8928
// Function ID: 8929
// Dependencies: [8924, 8925, 8926, 5259, 8916]

// Module 8928
import normalizeColor2 from "normalizeColor" /* 8916 */;
import _mod8924 from "module_8924" /* 8924 */;
import normalizeColor3 from "normalizeColor" /* 8925 */;
import merged22 from "merged2" /* 8926 */;
import "module_5259";
import module_5259_mod from "module_5259" /* 5259 */;

let module_5259;
const obj = { resizeMode: module_5259.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5259.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5259.number, borderRadius: module_5259.number, overflow: module_5259.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5259.number, overlayColor: module_5259.string, borderTopLeftRadius: module_5259.number, borderTopRightRadius: module_5259.number, borderBottomLeftRadius: module_5259.number, borderBottomRightRadius: module_5259.number };
const size = Object.assign(_mod8924);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5259 = module_5259_mod;

export default obj;
