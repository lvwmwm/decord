// Module ID: 9172
// Function ID: 9173
// Dependencies: [9163, 9156, 5560]

// Module 9172
import normalizeColor from "normalizeColor" /* 9156 */;
import _mod9163 from "module_9163" /* 9163 */;
import "module_5560";
import module_5560_mod from "module_5560" /* 5560 */;

let arrayOf;
let module_5560;
let size;
const obj = { color: normalizeColor, fontFamily: module_5560.string, fontSize: module_5560.number, fontStyle: module_5560.oneOf(["normal", "italic"]), fontWeight: module_5560.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5560.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5560.shape(size), textShadowRadius: module_5560.number, textShadowColor: normalizeColor, letterSpacing: module_5560.number, lineHeight: module_5560.number, textAlign: module_5560.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5560.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5560.bool, textDecorationLine: module_5560.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5560.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5560.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5560.oneOf(["auto", "ltr", "rtl"]) };
const module_9163 = Object.assign(_mod9163);
module_5560 = module_5560_mod;
arrayOf = module_5560.arrayOf;
module_5560 = module_5560_mod;
size = { width: module_5560.number, height: module_5560.number };
module_5560 = module_5560_mod;

export default obj;
