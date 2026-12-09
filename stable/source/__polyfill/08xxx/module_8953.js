// Module ID: 8953
// Function ID: 8954
// Dependencies: [8954, 8955, 8962, 5142]

// Module 8953
import _mod8954 from "module_8954" /* 8954 */;
import _mod8962 from "module_8962" /* 8962 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 8955 */;
import module_5142_mod from "module_5142" /* 5142 */;
import "module_5142";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5142;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod8962), source: oneOfType(items), blurRadius: module_5142.number, defaultSource: module_5142.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5142.bool, fadeDuration: module_5142.number, internal_analyticTag: module_5142.string, onLoadStart: module_5142.func, onError: module_5142.func, onLoad: module_5142.func, onLoadEnd: module_5142.func, testID: module_5142.string, resizeMethod: module_5142.oneOf(["auto", "resize", "scale"]), resizeMode: module_5142.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_8954 = Object.assign(_mod8954);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5142 = module_5142_mod;
oneOfType = module_5142.oneOfType;
module_5142 = module_5142_mod;
const shape = module_5142.shape;
const obj2 = { uri: module_5142.string, headers: module_5142.objectOf(module_5142.string) };
module_5142 = module_5142_mod;
items = [shape(obj2), module_5142.number, ];
module_5142 = module_5142_mod;
const arrayOf = module_5142.arrayOf;
module_5142 = module_5142_mod;
const size = { uri: module_5142.string, width: module_5142.number, height: module_5142.number, headers: module_5142.objectOf(module_5142.string) };
const shape2 = module_5142.shape;
items[2] = arrayOf(shape2(size));
module_5142 = module_5142_mod;
oneOfType2 = module_5142.oneOfType;
module_5142 = module_5142_mod;
items1 = [, ];
const obj3 = { uri: module_5142.string };
items1[0] = module_5142.shape(obj3);
items1[1] = module_5142.number;
module_5142 = module_5142_mod;

export default obj;
