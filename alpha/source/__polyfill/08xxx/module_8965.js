// Module ID: 8965
// Function ID: 8966
// Dependencies: [8956, 8949, 5278]

// Module 8965
import normalizeColor from "normalizeColor" /* 8949 */;
import _mod8956 from "module_8956" /* 8956 */;
import "module_5278";
import module_5278_mod from "module_5278" /* 5278 */;

let arrayOf;
let module_5278;
let size;
const obj = { color: normalizeColor, fontFamily: module_5278.string, fontSize: module_5278.number, fontStyle: module_5278.oneOf(["normal", "italic"]), fontWeight: module_5278.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5278.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5278.shape(size), textShadowRadius: module_5278.number, textShadowColor: normalizeColor, letterSpacing: module_5278.number, lineHeight: module_5278.number, textAlign: module_5278.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5278.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5278.bool, textDecorationLine: module_5278.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5278.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5278.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5278.oneOf(["auto", "ltr", "rtl"]) };
const module_8956 = Object.assign(_mod8956);
module_5278 = module_5278_mod;
arrayOf = module_5278.arrayOf;
module_5278 = module_5278_mod;
size = { width: module_5278.number, height: module_5278.number };
module_5278 = module_5278_mod;

export default obj;
