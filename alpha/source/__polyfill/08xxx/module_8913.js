// Module ID: 8913
// Function ID: 8914
// Dependencies: [8904, 8897, 5230]

// Module 8913
import normalizeColor from "normalizeColor" /* 8897 */;
import _mod8904 from "module_8904" /* 8904 */;
import "module_5230";
import module_5230_mod from "module_5230" /* 5230 */;

let arrayOf;
let module_5230;
let size;
const obj = { color: normalizeColor, fontFamily: module_5230.string, fontSize: module_5230.number, fontStyle: module_5230.oneOf(["normal", "italic"]), fontWeight: module_5230.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5230.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5230.shape(size), textShadowRadius: module_5230.number, textShadowColor: normalizeColor, letterSpacing: module_5230.number, lineHeight: module_5230.number, textAlign: module_5230.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5230.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5230.bool, textDecorationLine: module_5230.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5230.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5230.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5230.oneOf(["auto", "ltr", "rtl"]) };
const module_8904 = Object.assign(_mod8904);
module_5230 = module_5230_mod;
arrayOf = module_5230.arrayOf;
module_5230 = module_5230_mod;
size = { width: module_5230.number, height: module_5230.number };
module_5230 = module_5230_mod;

export default obj;
