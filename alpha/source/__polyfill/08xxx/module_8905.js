// Module ID: 8905
// Function ID: 8906
// Dependencies: [8896, 8889, 5227]

// Module 8905
import normalizeColor from "normalizeColor" /* 8889 */;
import _mod8896 from "module_8896" /* 8896 */;
import "module_5227";
import module_5227_mod from "module_5227" /* 5227 */;

let arrayOf;
let module_5227;
let size;
const obj = { color: normalizeColor, fontFamily: module_5227.string, fontSize: module_5227.number, fontStyle: module_5227.oneOf(["normal", "italic"]), fontWeight: module_5227.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5227.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5227.shape(size), textShadowRadius: module_5227.number, textShadowColor: normalizeColor, letterSpacing: module_5227.number, lineHeight: module_5227.number, textAlign: module_5227.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5227.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5227.bool, textDecorationLine: module_5227.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5227.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5227.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5227.oneOf(["auto", "ltr", "rtl"]) };
const module_8896 = Object.assign(_mod8896);
module_5227 = module_5227_mod;
arrayOf = module_5227.arrayOf;
module_5227 = module_5227_mod;
size = { width: module_5227.number, height: module_5227.number };
module_5227 = module_5227_mod;

export default obj;
