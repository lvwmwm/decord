// Module ID: 9069
// Function ID: 9070
// Dependencies: [9070, 9071, 9078, 5489]

// Module 9069
import _mod9070 from "module_9070" /* 9070 */;
import _mod9078 from "module_9078" /* 9078 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 9071 */;
import module_5489_mod from "module_5489" /* 5489 */;
import "module_5489";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5489;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod9078), source: oneOfType(items), blurRadius: module_5489.number, defaultSource: module_5489.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5489.bool, fadeDuration: module_5489.number, internal_analyticTag: module_5489.string, onLoadStart: module_5489.func, onError: module_5489.func, onLoad: module_5489.func, onLoadEnd: module_5489.func, testID: module_5489.string, resizeMethod: module_5489.oneOf(["auto", "resize", "scale"]), resizeMode: module_5489.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_9070 = Object.assign(_mod9070);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5489 = module_5489_mod;
oneOfType = module_5489.oneOfType;
module_5489 = module_5489_mod;
const shape = module_5489.shape;
const obj2 = { uri: module_5489.string, headers: module_5489.objectOf(module_5489.string) };
module_5489 = module_5489_mod;
items = [shape(obj2), module_5489.number, ];
module_5489 = module_5489_mod;
const arrayOf = module_5489.arrayOf;
module_5489 = module_5489_mod;
const size = { uri: module_5489.string, width: module_5489.number, height: module_5489.number, headers: module_5489.objectOf(module_5489.string) };
const shape2 = module_5489.shape;
items[2] = arrayOf(shape2(size));
module_5489 = module_5489_mod;
oneOfType2 = module_5489.oneOfType;
module_5489 = module_5489_mod;
items1 = [, ];
const obj3 = { uri: module_5489.string };
items1[0] = module_5489.shape(obj3);
items1[1] = module_5489.number;
module_5489 = module_5489_mod;

export default obj;
