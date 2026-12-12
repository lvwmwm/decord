// Module ID: 8981
// Function ID: 8982
// Dependencies: [8972, 8965, 5284]

// Module 8981
import normalizeColor from "normalizeColor" /* 8965 */;
import _mod8972 from "module_8972" /* 8972 */;
import "module_5284";
import module_5284_mod from "module_5284" /* 5284 */;

let arrayOf;
let module_5284;
let size;
const obj = { color: normalizeColor, fontFamily: module_5284.string, fontSize: module_5284.number, fontStyle: module_5284.oneOf(["normal", "italic"]), fontWeight: module_5284.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5284.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5284.shape(size), textShadowRadius: module_5284.number, textShadowColor: normalizeColor, letterSpacing: module_5284.number, lineHeight: module_5284.number, textAlign: module_5284.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5284.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5284.bool, textDecorationLine: module_5284.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5284.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5284.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5284.oneOf(["auto", "ltr", "rtl"]) };
const module_8972 = Object.assign(_mod8972);
module_5284 = module_5284_mod;
arrayOf = module_5284.arrayOf;
module_5284 = module_5284_mod;
size = { width: module_5284.number, height: module_5284.number };
module_5284 = module_5284_mod;

export default obj;
