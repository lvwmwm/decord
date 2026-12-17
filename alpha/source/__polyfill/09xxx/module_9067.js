// Module ID: 9067
// Function ID: 9068
// Dependencies: [9058, 9051, 5355]

// Module 9067
import normalizeColor from "normalizeColor" /* 9051 */;
import _mod9058 from "module_9058" /* 9058 */;
import "module_5355";
import module_5355_mod from "module_5355" /* 5355 */;

let arrayOf;
let module_5355;
let size;
const obj = { color: normalizeColor, fontFamily: module_5355.string, fontSize: module_5355.number, fontStyle: module_5355.oneOf(["normal", "italic"]), fontWeight: module_5355.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5355.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5355.shape(size), textShadowRadius: module_5355.number, textShadowColor: normalizeColor, letterSpacing: module_5355.number, lineHeight: module_5355.number, textAlign: module_5355.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5355.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5355.bool, textDecorationLine: module_5355.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5355.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5355.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5355.oneOf(["auto", "ltr", "rtl"]) };
const module_9058 = Object.assign(_mod9058);
module_5355 = module_5355_mod;
arrayOf = module_5355.arrayOf;
module_5355 = module_5355_mod;
size = { width: module_5355.number, height: module_5355.number };
module_5355 = module_5355_mod;

export default obj;
