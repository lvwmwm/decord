// Module ID: 8968
// Function ID: 8969
// Dependencies: [8969, 8970, 8977, 5284]

// Module 8968
import _mod8969 from "module_8969" /* 8969 */;
import _mod8977 from "module_8977" /* 8977 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 8970 */;
import module_5284_mod from "module_5284" /* 5284 */;
import "module_5284";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5284;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod8977), source: oneOfType(items), blurRadius: module_5284.number, defaultSource: module_5284.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5284.bool, fadeDuration: module_5284.number, internal_analyticTag: module_5284.string, onLoadStart: module_5284.func, onError: module_5284.func, onLoad: module_5284.func, onLoadEnd: module_5284.func, testID: module_5284.string, resizeMethod: module_5284.oneOf(["auto", "resize", "scale"]), resizeMode: module_5284.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_8969 = Object.assign(_mod8969);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5284 = module_5284_mod;
oneOfType = module_5284.oneOfType;
module_5284 = module_5284_mod;
const shape = module_5284.shape;
const obj2 = { uri: module_5284.string, headers: module_5284.objectOf(module_5284.string) };
module_5284 = module_5284_mod;
items = [shape(obj2), module_5284.number, ];
module_5284 = module_5284_mod;
const arrayOf = module_5284.arrayOf;
module_5284 = module_5284_mod;
const size = { uri: module_5284.string, width: module_5284.number, height: module_5284.number, headers: module_5284.objectOf(module_5284.string) };
const shape2 = module_5284.shape;
items[2] = arrayOf(shape2(size));
module_5284 = module_5284_mod;
oneOfType2 = module_5284.oneOfType;
module_5284 = module_5284_mod;
items1 = [, ];
const obj3 = { uri: module_5284.string };
items1[0] = module_5284.shape(obj3);
items1[1] = module_5284.number;
module_5284 = module_5284_mod;

export default obj;
