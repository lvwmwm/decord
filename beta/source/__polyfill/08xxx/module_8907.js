// Module ID: 8907
// Function ID: 8908
// Dependencies: [8898, 8891, 5229]

// Module 8907
import normalizeColor from "normalizeColor" /* 8891 */;
import _mod8898 from "module_8898" /* 8898 */;
import "module_5229";
import module_5229_mod from "module_5229" /* 5229 */;

let arrayOf;
let module_5229;
let size;
const obj = { color: normalizeColor, fontFamily: module_5229.string, fontSize: module_5229.number, fontStyle: module_5229.oneOf(["normal", "italic"]), fontWeight: module_5229.oneOf(["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]), fontVariant: arrayOf(module_5229.oneOf(["small-caps", "oldstyle-nums", "lining-nums", "tabular-nums", "proportional-nums"])), textShadowOffset: module_5229.shape(size), textShadowRadius: module_5229.number, textShadowColor: normalizeColor, letterSpacing: module_5229.number, lineHeight: module_5229.number, textAlign: module_5229.oneOf(["auto", "left", "right", "center", "justify"]), textAlignVertical: module_5229.oneOf(["auto", "top", "bottom", "center"]), includeFontPadding: module_5229.bool, textDecorationLine: module_5229.oneOf(["none", "underline", "line-through", "underline line-through"]), textDecorationStyle: module_5229.oneOf(["solid", "double", "dotted", "dashed"]), textDecorationColor: normalizeColor, textTransform: module_5229.oneOf(["none", "capitalize", "uppercase", "lowercase"]), writingDirection: module_5229.oneOf(["auto", "ltr", "rtl"]) };
const module_8898 = Object.assign(_mod8898);
module_5229 = module_5229_mod;
arrayOf = module_5229.arrayOf;
module_5229 = module_5229_mod;
size = { width: module_5229.number, height: module_5229.number };
module_5229 = module_5229_mod;

export default obj;
