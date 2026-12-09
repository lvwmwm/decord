// Module ID: 8929
// Function ID: 8930
// Dependencies: [8920, 8913, 5244]

// Module 8929
import normalizeColor from "normalizeColor" /* 8913 */;
import _mod8920 from "module_8920" /* 8920 */;
import "module_5244";
import module_5244_mod from "module_5244" /* 5244 */;

let arrayOf;
let module_5244;
let size;
const obj = { color: normalizeColor, fontFamily: module_5244.string, fontSize: module_5244.number, fontStyle: module_5244.oneOf(["normal", "italic"]), fontWeight: module_5244.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5244.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5244.shape(size), textShadowRadius: module_5244.number, textShadowColor: normalizeColor, letterSpacing: module_5244.number, lineHeight: module_5244.number, textAlign: module_5244.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5244.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5244.bool, textDecorationLine: module_5244.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5244.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5244.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5244.oneOf(["auto", "ltr", "rtl"]) };
const module_8920 = Object.assign(_mod8920);
module_5244 = module_5244_mod;
arrayOf = module_5244.arrayOf;
module_5244 = module_5244_mod;
size = { width: module_5244.number, height: module_5244.number };
module_5244 = module_5244_mod;

export default obj;
