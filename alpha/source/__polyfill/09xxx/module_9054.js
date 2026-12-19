// Module ID: 9054
// Function ID: 9055
// Dependencies: [9045, 9038, 5461]

// Module 9054
import normalizeColor from "normalizeColor" /* 9038 */;
import _mod9045 from "module_9045" /* 9045 */;
import "module_5461";
import module_5461_mod from "module_5461" /* 5461 */;

let arrayOf;
let module_5461;
let size;
const obj = { color: normalizeColor, fontFamily: module_5461.string, fontSize: module_5461.number, fontStyle: module_5461.oneOf(["normal", "italic"]), fontWeight: module_5461.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5461.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5461.shape(size), textShadowRadius: module_5461.number, textShadowColor: normalizeColor, letterSpacing: module_5461.number, lineHeight: module_5461.number, textAlign: module_5461.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5461.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5461.bool, textDecorationLine: module_5461.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5461.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5461.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5461.oneOf(["auto", "ltr", "rtl"]) };
const module_9045 = Object.assign(_mod9045);
module_5461 = module_5461_mod;
arrayOf = module_5461.arrayOf;
module_5461 = module_5461_mod;
size = { width: module_5461.number, height: module_5461.number };
module_5461 = module_5461_mod;

export default obj;
