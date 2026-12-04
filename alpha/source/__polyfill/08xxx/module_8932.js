// Module ID: 8932
// Function ID: 8933
// Dependencies: [8923, 8916, 5259]

// Module 8932
import normalizeColor from "normalizeColor" /* 8916 */;
import _mod8923 from "module_8923" /* 8923 */;
import "module_5259";
import module_5259_mod from "module_5259" /* 5259 */;

let arrayOf;
let module_5259;
let size;
const obj = { color: normalizeColor, fontFamily: module_5259.string, fontSize: module_5259.number, fontStyle: module_5259.oneOf(["normal", "italic"]), fontWeight: module_5259.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5259.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5259.shape(size), textShadowRadius: module_5259.number, textShadowColor: normalizeColor, letterSpacing: module_5259.number, lineHeight: module_5259.number, textAlign: module_5259.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5259.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5259.bool, textDecorationLine: module_5259.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5259.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5259.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5259.oneOf(["auto", "ltr", "rtl"]) };
const module_8923 = Object.assign(_mod8923);
module_5259 = module_5259_mod;
arrayOf = module_5259.arrayOf;
module_5259 = module_5259_mod;
size = { width: module_5259.number, height: module_5259.number };
module_5259 = module_5259_mod;

export default obj;
