// Module ID: 8900
// Function ID: 8901
// Dependencies: [8896, 8897, 8898, 5227, 8888]

// Module 8900
import normalizeColor2 from "normalizeColor" /* 8888 */;
import _mod8896 from "module_8896" /* 8896 */;
import normalizeColor3 from "normalizeColor" /* 8897 */;
import merged22 from "merged2" /* 8898 */;
import "module_5227";
import module_5227_mod from "module_5227" /* 5227 */;

let module_5227;
const obj = { resizeMode: module_5227.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5227.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5227.number, borderRadius: module_5227.number, overflow: module_5227.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5227.number, overlayColor: module_5227.string, borderTopLeftRadius: module_5227.number, borderTopRightRadius: module_5227.number, borderBottomLeftRadius: module_5227.number, borderBottomRightRadius: module_5227.number };
const size = Object.assign(_mod8896);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5227 = module_5227_mod;

export default obj;
