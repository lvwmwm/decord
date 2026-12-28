// Module ID: 9173
// Function ID: 9174
// Dependencies: [9164, 9157, 5560]

// Module 9173
import normalizeColor from "normalizeColor" /* 9157 */;
import _mod9164 from "module_9164" /* 9164 */;
import "module_5560";
import module_5560_mod from "module_5560" /* 5560 */;

let arrayOf;
let module_5560;
let size;
const obj = { color: normalizeColor, fontFamily: module_5560.string, fontSize: module_5560.number, fontStyle: module_5560.oneOf(["normal", "italic"]), fontWeight: module_5560.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5560.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5560.shape(size), textShadowRadius: module_5560.number, textShadowColor: normalizeColor, letterSpacing: module_5560.number, lineHeight: module_5560.number, textAlign: module_5560.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5560.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5560.bool, textDecorationLine: module_5560.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5560.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5560.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5560.oneOf(["auto", "ltr", "rtl"]) };
const module_9164 = Object.assign(_mod9164);
module_5560 = module_5560_mod;
arrayOf = module_5560.arrayOf;
module_5560 = module_5560_mod;
size = { width: module_5560.number, height: module_5560.number };
module_5560 = module_5560_mod;

export default obj;
