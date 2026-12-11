// Module ID: 8952
// Function ID: 8953
// Dependencies: [8953, 8954, 8961, 5278]

// Module 8952
import _mod8953 from "module_8953" /* 8953 */;
import _mod8961 from "module_8961" /* 8961 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 8954 */;
import module_5278_mod from "module_5278" /* 5278 */;
import "module_5278";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5278;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod8961), source: oneOfType(items), blurRadius: module_5278.number, defaultSource: module_5278.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5278.bool, fadeDuration: module_5278.number, internal_analyticTag: module_5278.string, onLoadStart: module_5278.func, onError: module_5278.func, onLoad: module_5278.func, onLoadEnd: module_5278.func, testID: module_5278.string, resizeMethod: module_5278.oneOf(["auto", "resize", "scale"]), resizeMode: module_5278.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_8953 = Object.assign(_mod8953);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5278 = module_5278_mod;
oneOfType = module_5278.oneOfType;
module_5278 = module_5278_mod;
const shape = module_5278.shape;
const obj2 = { uri: module_5278.string, headers: module_5278.objectOf(module_5278.string) };
module_5278 = module_5278_mod;
items = [shape(obj2), module_5278.number, ];
module_5278 = module_5278_mod;
const arrayOf = module_5278.arrayOf;
module_5278 = module_5278_mod;
const size = { uri: module_5278.string, width: module_5278.number, height: module_5278.number, headers: module_5278.objectOf(module_5278.string) };
const shape2 = module_5278.shape;
items[2] = arrayOf(shape2(size));
module_5278 = module_5278_mod;
oneOfType2 = module_5278.oneOfType;
module_5278 = module_5278_mod;
items1 = [, ];
const obj3 = { uri: module_5278.string };
items1[0] = module_5278.shape(obj3);
items1[1] = module_5278.number;
module_5278 = module_5278_mod;

export default obj;
