// Module ID: 8976
// Function ID: 8977
// Dependencies: [8967, 8960, 5282]

// Module 8976
import normalizeColor from "normalizeColor" /* 8960 */;
import _mod8967 from "module_8967" /* 8967 */;
import "module_5282";
import module_5282_mod from "module_5282" /* 5282 */;

let arrayOf;
let module_5282;
let size;
const obj = { color: normalizeColor, fontFamily: module_5282.string, fontSize: module_5282.number, fontStyle: module_5282.oneOf(["normal", "italic"]), fontWeight: module_5282.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5282.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5282.shape(size), textShadowRadius: module_5282.number, textShadowColor: normalizeColor, letterSpacing: module_5282.number, lineHeight: module_5282.number, textAlign: module_5282.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5282.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5282.bool, textDecorationLine: module_5282.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5282.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5282.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5282.oneOf(["auto", "ltr", "rtl"]) };
const module_8967 = Object.assign(_mod8967);
module_5282 = module_5282_mod;
arrayOf = module_5282.arrayOf;
module_5282 = module_5282_mod;
size = { width: module_5282.number, height: module_5282.number };
module_5282 = module_5282_mod;

export default obj;
