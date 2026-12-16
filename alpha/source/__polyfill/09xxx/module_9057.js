// Module ID: 9057
// Function ID: 9058
// Dependencies: [9048, 9041, 5350]

// Module 9057
import normalizeColor from "normalizeColor" /* 9041 */;
import _mod9048 from "module_9048" /* 9048 */;
import "module_5350";
import module_5350_mod from "module_5350" /* 5350 */;

let arrayOf;
let module_5350;
let size;
const obj = { color: normalizeColor, fontFamily: module_5350.string, fontSize: module_5350.number, fontStyle: module_5350.oneOf(["normal", "italic"]), fontWeight: module_5350.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5350.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5350.shape(size), textShadowRadius: module_5350.number, textShadowColor: normalizeColor, letterSpacing: module_5350.number, lineHeight: module_5350.number, textAlign: module_5350.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5350.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5350.bool, textDecorationLine: module_5350.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5350.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5350.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5350.oneOf(["auto", "ltr", "rtl"]) };
const module_9048 = Object.assign(_mod9048);
module_5350 = module_5350_mod;
arrayOf = module_5350.arrayOf;
module_5350 = module_5350_mod;
size = { width: module_5350.number, height: module_5350.number };
module_5350 = module_5350_mod;

export default obj;
