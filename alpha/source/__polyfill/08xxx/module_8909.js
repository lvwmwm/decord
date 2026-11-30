// Module ID: 8909
// Function ID: 8910
// Dependencies: [8900, 8893, 5085]

// Module 8909
import normalizeColor from "normalizeColor" /* 8893 */;
import _mod8900 from "module_8900" /* 8900 */;
import "module_5085";
import module_5085_mod from "module_5085" /* 5085 */;

let arrayOf;
let module_5085;
let size;
const obj = { color: normalizeColor, fontFamily: module_5085.string, fontSize: module_5085.number, fontStyle: module_5085.oneOf(["normal", "italic"]), fontWeight: module_5085.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5085.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5085.shape(size), textShadowRadius: module_5085.number, textShadowColor: normalizeColor, letterSpacing: module_5085.number, lineHeight: module_5085.number, textAlign: module_5085.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5085.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5085.bool, textDecorationLine: module_5085.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5085.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5085.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5085.oneOf(["auto", "ltr", "rtl"]) };
const module_8900 = Object.assign(_mod8900);
module_5085 = module_5085_mod;
arrayOf = module_5085.arrayOf;
module_5085 = module_5085_mod;
size = { width: module_5085.number, height: module_5085.number };
module_5085 = module_5085_mod;

export default obj;
