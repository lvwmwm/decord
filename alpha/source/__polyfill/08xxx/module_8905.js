// Module ID: 8905
// Function ID: 8906
// Dependencies: [8901, 8902, 8903, 5085, 8893]

// Module 8905
import normalizeColor2 from "normalizeColor" /* 8893 */;
import _mod8901 from "module_8901" /* 8901 */;
import normalizeColor3 from "normalizeColor" /* 8902 */;
import merged22 from "merged2" /* 8903 */;
import "module_5085";
import module_5085_mod from "module_5085" /* 5085 */;

let module_5085;
const obj = { resizeMode: module_5085.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5085.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5085.number, borderRadius: module_5085.number, overflow: module_5085.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5085.number, overlayColor: module_5085.string, borderTopLeftRadius: module_5085.number, borderTopRightRadius: module_5085.number, borderBottomLeftRadius: module_5085.number, borderBottomRightRadius: module_5085.number };
const size = Object.assign(_mod8901);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5085 = module_5085_mod;

export default obj;
