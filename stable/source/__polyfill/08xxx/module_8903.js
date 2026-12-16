// Module ID: 8903
// Function ID: 8904
// Dependencies: [8899, 8900, 8901, 5229, 8891]

// Module 8903
import normalizeColor2 from "normalizeColor" /* 8891 */;
import _mod8899 from "module_8899" /* 8899 */;
import normalizeColor3 from "normalizeColor" /* 8900 */;
import merged22 from "merged2" /* 8901 */;
import "module_5229";
import module_5229_mod from "module_5229" /* 5229 */;

let module_5229;
const obj = { resizeMode: module_5229.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5229.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5229.number, borderRadius: module_5229.number, overflow: module_5229.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5229.number, overlayColor: module_5229.string, borderTopLeftRadius: module_5229.number, borderTopRightRadius: module_5229.number, borderBottomLeftRadius: module_5229.number, borderBottomRightRadius: module_5229.number };
const size = Object.assign(_mod8899);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5229 = module_5229_mod;

export default obj;
