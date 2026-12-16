// Module ID: 9044
// Function ID: 9045
// Dependencies: [9045, 9046, 9053, 5350]

// Module 9044
import _mod9045 from "module_9045" /* 9045 */;
import _mod9053 from "module_9053" /* 9053 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 9046 */;
import module_5350_mod from "module_5350" /* 5350 */;
import "module_5350";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5350;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod9053), source: oneOfType(items), blurRadius: module_5350.number, defaultSource: module_5350.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5350.bool, fadeDuration: module_5350.number, internal_analyticTag: module_5350.string, onLoadStart: module_5350.func, onError: module_5350.func, onLoad: module_5350.func, onLoadEnd: module_5350.func, testID: module_5350.string, resizeMethod: module_5350.oneOf(["auto", "resize", "scale"]), resizeMode: module_5350.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_9045 = Object.assign(_mod9045);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5350 = module_5350_mod;
oneOfType = module_5350.oneOfType;
module_5350 = module_5350_mod;
const shape = module_5350.shape;
const obj2 = { uri: module_5350.string, headers: module_5350.objectOf(module_5350.string) };
module_5350 = module_5350_mod;
items = [shape(obj2), module_5350.number, ];
module_5350 = module_5350_mod;
const arrayOf = module_5350.arrayOf;
module_5350 = module_5350_mod;
const size = { uri: module_5350.string, width: module_5350.number, height: module_5350.number, headers: module_5350.objectOf(module_5350.string) };
const shape2 = module_5350.shape;
items[2] = arrayOf(shape2(size));
module_5350 = module_5350_mod;
oneOfType2 = module_5350.oneOfType;
module_5350 = module_5350_mod;
items1 = [, ];
const obj3 = { uri: module_5350.string };
items1[0] = module_5350.shape(obj3);
items1[1] = module_5350.number;
module_5350 = module_5350_mod;

export default obj;
