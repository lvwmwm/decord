// Module ID: 8900
// Function ID: 8901
// Dependencies: [8901, 8902, 8909, 5230]

// Module 8900
import _mod8901 from "module_8901" /* 8901 */;
import _mod8909 from "module_8909" /* 8909 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 8902 */;
import module_5230_mod from "module_5230" /* 5230 */;
import "module_5230";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5230;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod8909), source: oneOfType(items), blurRadius: module_5230.number, defaultSource: module_5230.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5230.bool, fadeDuration: module_5230.number, internal_analyticTag: module_5230.string, onLoadStart: module_5230.func, onError: module_5230.func, onLoad: module_5230.func, onLoadEnd: module_5230.func, testID: module_5230.string, resizeMethod: module_5230.oneOf(["auto", "resize", "scale"]), resizeMode: module_5230.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_8901 = Object.assign(_mod8901);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5230 = module_5230_mod;
oneOfType = module_5230.oneOfType;
module_5230 = module_5230_mod;
const shape = module_5230.shape;
const obj2 = { uri: module_5230.string, headers: module_5230.objectOf(module_5230.string) };
module_5230 = module_5230_mod;
items = [shape(obj2), module_5230.number, ];
module_5230 = module_5230_mod;
const arrayOf = module_5230.arrayOf;
module_5230 = module_5230_mod;
const size = { uri: module_5230.string, width: module_5230.number, height: module_5230.number, headers: module_5230.objectOf(module_5230.string) };
const shape2 = module_5230.shape;
items[2] = arrayOf(shape2(size));
module_5230 = module_5230_mod;
oneOfType2 = module_5230.oneOfType;
module_5230 = module_5230_mod;
items1 = [, ];
const obj3 = { uri: module_5230.string };
items1[0] = module_5230.shape(obj3);
items1[1] = module_5230.number;
module_5230 = module_5230_mod;

export default obj;
