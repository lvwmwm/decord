// Module ID: 9168
// Function ID: 9169
// Dependencies: [9159, 9152, 5558]

// Module 9168
import normalizeColor from "normalizeColor" /* 9152 */;
import _mod9159 from "module_9159" /* 9159 */;
import "module_5558";
import module_5558_mod from "module_5558" /* 5558 */;

let arrayOf;
let module_5558;
let size;
const obj = { color: normalizeColor, fontFamily: module_5558.string, fontSize: module_5558.number, fontStyle: module_5558.oneOf(["normal", "italic"]), fontWeight: module_5558.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5558.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5558.shape(size), textShadowRadius: module_5558.number, textShadowColor: normalizeColor, letterSpacing: module_5558.number, lineHeight: module_5558.number, textAlign: module_5558.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5558.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5558.bool, textDecorationLine: module_5558.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5558.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5558.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5558.oneOf(["auto", "ltr", "rtl"]) };
const module_9159 = Object.assign(_mod9159);
module_5558 = module_5558_mod;
arrayOf = module_5558.arrayOf;
module_5558 = module_5558_mod;
size = { width: module_5558.number, height: module_5558.number };
module_5558 = module_5558_mod;

export default obj;
