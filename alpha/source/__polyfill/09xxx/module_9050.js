// Module ID: 9050
// Function ID: 9051
// Dependencies: [9046, 9047, 9048, 5461, 9038]

// Module 9050
import normalizeColor2 from "normalizeColor" /* 9038 */;
import _mod9046 from "module_9046" /* 9046 */;
import normalizeColor3 from "normalizeColor" /* 9047 */;
import merged22 from "merged2" /* 9048 */;
import "module_5461";
import module_5461_mod from "module_5461" /* 5461 */;

let module_5461;
const obj = { resizeMode: module_5461.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5461.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5461.number, borderRadius: module_5461.number, overflow: module_5461.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5461.number, overlayColor: module_5461.string, borderTopLeftRadius: module_5461.number, borderTopRightRadius: module_5461.number, borderBottomLeftRadius: module_5461.number, borderBottomRightRadius: module_5461.number };
const size = Object.assign(_mod9046);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5461 = module_5461_mod;

export default obj;
