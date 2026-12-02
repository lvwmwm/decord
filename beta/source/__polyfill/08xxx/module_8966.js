// Module ID: 8966
// Function ID: 8967
// Dependencies: [8957, 8950, 5142]

// Module 8966
import normalizeColor from "normalizeColor" /* 8950 */;
import _mod8957 from "module_8957" /* 8957 */;
import "module_5142";
import module_5142_mod from "module_5142" /* 5142 */;

let arrayOf;
let module_5142;
let size;
const obj = { color: normalizeColor, fontFamily: module_5142.string, fontSize: module_5142.number, fontStyle: module_5142.oneOf(["normal", "italic"]), fontWeight: module_5142.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5142.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5142.shape(size), textShadowRadius: module_5142.number, textShadowColor: normalizeColor, letterSpacing: module_5142.number, lineHeight: module_5142.number, textAlign: module_5142.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5142.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5142.bool, textDecorationLine: module_5142.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5142.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5142.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5142.oneOf(["auto", "ltr", "rtl"]) };
const module_8957 = Object.assign(_mod8957);
module_5142 = module_5142_mod;
arrayOf = module_5142.arrayOf;
module_5142 = module_5142_mod;
size = { width: module_5142.number, height: module_5142.number };
module_5142 = module_5142_mod;

export default obj;
