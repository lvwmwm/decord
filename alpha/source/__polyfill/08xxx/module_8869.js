// Module ID: 8869
// Function ID: 8870
// Dependencies: [8860, 8853, 5195]

// Module 8869
import normalizeColor from "normalizeColor" /* 8853 */;
import _mod8860 from "module_8860" /* 8860 */;
import "module_5195";
import module_5195_mod from "module_5195" /* 5195 */;

let arrayOf;
let module_5195;
let size;
const obj = { color: normalizeColor, fontFamily: module_5195.string, fontSize: module_5195.number, fontStyle: module_5195.oneOf(["normal", "italic"]), fontWeight: module_5195.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5195.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5195.shape(size), textShadowRadius: module_5195.number, textShadowColor: normalizeColor, letterSpacing: module_5195.number, lineHeight: module_5195.number, textAlign: module_5195.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5195.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5195.bool, textDecorationLine: module_5195.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5195.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5195.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5195.oneOf(["auto", "ltr", "rtl"]) };
const module_8860 = Object.assign(_mod8860);
module_5195 = module_5195_mod;
arrayOf = module_5195.arrayOf;
module_5195 = module_5195_mod;
size = { width: module_5195.number, height: module_5195.number };
module_5195 = module_5195_mod;

export default obj;
