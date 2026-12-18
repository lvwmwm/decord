// Module ID: 9082
// Function ID: 9083
// Dependencies: [9073, 9066, 5489]

// Module 9082
import normalizeColor from "normalizeColor" /* 9066 */;
import _mod9073 from "module_9073" /* 9073 */;
import "module_5489";
import module_5489_mod from "module_5489" /* 5489 */;

let arrayOf;
let module_5489;
let size;
const obj = { color: normalizeColor, fontFamily: module_5489.string, fontSize: module_5489.number, fontStyle: module_5489.oneOf(["normal", "italic"]), fontWeight: module_5489.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5489.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5489.shape(size), textShadowRadius: module_5489.number, textShadowColor: normalizeColor, letterSpacing: module_5489.number, lineHeight: module_5489.number, textAlign: module_5489.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5489.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5489.bool, textDecorationLine: module_5489.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5489.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5489.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5489.oneOf(["auto", "ltr", "rtl"]) };
const module_9073 = Object.assign(_mod9073);
module_5489 = module_5489_mod;
arrayOf = module_5489.arrayOf;
module_5489 = module_5489_mod;
size = { width: module_5489.number, height: module_5489.number };
module_5489 = module_5489_mod;

export default obj;
