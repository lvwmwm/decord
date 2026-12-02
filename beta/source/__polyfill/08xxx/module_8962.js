// Module ID: 8962
// Function ID: 8963
// Dependencies: [8958, 8959, 8960, 5142, 8950]

// Module 8962
import normalizeColor2 from "normalizeColor" /* 8950 */;
import _mod8958 from "module_8958" /* 8958 */;
import normalizeColor3 from "normalizeColor" /* 8959 */;
import merged22 from "merged2" /* 8960 */;
import "module_5142";
import module_5142_mod from "module_5142" /* 5142 */;

let module_5142;
const obj = { resizeMode: module_5142.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5142.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5142.number, borderRadius: module_5142.number, overflow: module_5142.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5142.number, overlayColor: module_5142.string, borderTopLeftRadius: module_5142.number, borderTopRightRadius: module_5142.number, borderBottomLeftRadius: module_5142.number, borderBottomRightRadius: module_5142.number };
const size = Object.assign(_mod8958);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5142 = module_5142_mod;

export default obj;
