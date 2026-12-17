// Module ID: 9063
// Function ID: 9064
// Dependencies: [9059, 9060, 9061, 5355, 9051]

// Module 9063
import normalizeColor2 from "normalizeColor" /* 9051 */;
import _mod9059 from "module_9059" /* 9059 */;
import normalizeColor3 from "normalizeColor" /* 9060 */;
import merged22 from "merged2" /* 9061 */;
import "module_5355";
import module_5355_mod from "module_5355" /* 5355 */;

let module_5355;
const obj = { resizeMode: module_5355.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5355.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5355.number, borderRadius: module_5355.number, overflow: module_5355.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5355.number, overlayColor: module_5355.string, borderTopLeftRadius: module_5355.number, borderTopRightRadius: module_5355.number, borderBottomLeftRadius: module_5355.number, borderBottomRightRadius: module_5355.number };
const size = Object.assign(_mod9059);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5355 = module_5355_mod;

export default obj;
