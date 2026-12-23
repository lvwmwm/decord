// Module ID: 9155
// Function ID: 9156
// Dependencies: [9156, 9157, 9164, 5558]

// Module 9155
import _mod9156 from "module_9156" /* 9156 */;
import _mod9164 from "module_9164" /* 9164 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 9157 */;
import module_5558_mod from "module_5558" /* 5558 */;
import "module_5558";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5558;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod9164), source: oneOfType(items), blurRadius: module_5558.number, defaultSource: module_5558.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5558.bool, fadeDuration: module_5558.number, internal_analyticTag: module_5558.string, onLoadStart: module_5558.func, onError: module_5558.func, onLoad: module_5558.func, onLoadEnd: module_5558.func, testID: module_5558.string, resizeMethod: module_5558.oneOf(["auto", "resize", "scale"]), resizeMode: module_5558.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_9156 = Object.assign(_mod9156);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5558 = module_5558_mod;
oneOfType = module_5558.oneOfType;
module_5558 = module_5558_mod;
const shape = module_5558.shape;
const obj2 = { uri: module_5558.string, headers: module_5558.objectOf(module_5558.string) };
module_5558 = module_5558_mod;
items = [shape(obj2), module_5558.number, ];
module_5558 = module_5558_mod;
const arrayOf = module_5558.arrayOf;
module_5558 = module_5558_mod;
const size = { uri: module_5558.string, width: module_5558.number, height: module_5558.number, headers: module_5558.objectOf(module_5558.string) };
const shape2 = module_5558.shape;
items[2] = arrayOf(shape2(size));
module_5558 = module_5558_mod;
oneOfType2 = module_5558.oneOfType;
module_5558 = module_5558_mod;
items1 = [, ];
const obj3 = { uri: module_5558.string };
items1[0] = module_5558.shape(obj3);
items1[1] = module_5558.number;
module_5558 = module_5558_mod;

export default obj;
