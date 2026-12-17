// Module ID: 9054
// Function ID: 9055
// Dependencies: [9055, 9056, 9063, 5355]

// Module 9054
import _mod9055 from "module_9055" /* 9055 */;
import _mod9063 from "module_9063" /* 9063 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 9056 */;
import module_5355_mod from "module_5355" /* 5355 */;
import "module_5355";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5355;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod9063), source: oneOfType(items), blurRadius: module_5355.number, defaultSource: module_5355.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5355.bool, fadeDuration: module_5355.number, internal_analyticTag: module_5355.string, onLoadStart: module_5355.func, onError: module_5355.func, onLoad: module_5355.func, onLoadEnd: module_5355.func, testID: module_5355.string, resizeMethod: module_5355.oneOf(["auto", "resize", "scale"]), resizeMode: module_5355.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_9055 = Object.assign(_mod9055);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5355 = module_5355_mod;
oneOfType = module_5355.oneOfType;
module_5355 = module_5355_mod;
const shape = module_5355.shape;
const obj2 = { uri: module_5355.string, headers: module_5355.objectOf(module_5355.string) };
module_5355 = module_5355_mod;
items = [shape(obj2), module_5355.number, ];
module_5355 = module_5355_mod;
const arrayOf = module_5355.arrayOf;
module_5355 = module_5355_mod;
const size = { uri: module_5355.string, width: module_5355.number, height: module_5355.number, headers: module_5355.objectOf(module_5355.string) };
const shape2 = module_5355.shape;
items[2] = arrayOf(shape2(size));
module_5355 = module_5355_mod;
oneOfType2 = module_5355.oneOfType;
module_5355 = module_5355_mod;
items1 = [, ];
const obj3 = { uri: module_5355.string };
items1[0] = module_5355.shape(obj3);
items1[1] = module_5355.number;
module_5355 = module_5355_mod;

export default obj;
