// Module ID: 8916
// Function ID: 8917
// Dependencies: [8917, 8918, 8925, 5244]

// Module 8916
import _mod8917 from "module_8917" /* 8917 */;
import _mod8925 from "module_8925" /* 8925 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 8918 */;
import module_5244_mod from "module_5244" /* 5244 */;
import "module_5244";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5244;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod8925), source: oneOfType(items), blurRadius: module_5244.number, defaultSource: module_5244.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5244.bool, fadeDuration: module_5244.number, internal_analyticTag: module_5244.string, onLoadStart: module_5244.func, onError: module_5244.func, onLoad: module_5244.func, onLoadEnd: module_5244.func, testID: module_5244.string, resizeMethod: module_5244.oneOf(["auto", "resize", "scale"]), resizeMode: module_5244.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_8917 = Object.assign(_mod8917);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5244 = module_5244_mod;
oneOfType = module_5244.oneOfType;
module_5244 = module_5244_mod;
const shape = module_5244.shape;
const obj2 = { uri: module_5244.string, headers: module_5244.objectOf(module_5244.string) };
module_5244 = module_5244_mod;
items = [shape(obj2), module_5244.number, ];
module_5244 = module_5244_mod;
const arrayOf = module_5244.arrayOf;
module_5244 = module_5244_mod;
const size = { uri: module_5244.string, width: module_5244.number, height: module_5244.number, headers: module_5244.objectOf(module_5244.string) };
const shape2 = module_5244.shape;
items[2] = arrayOf(shape2(size));
module_5244 = module_5244_mod;
oneOfType2 = module_5244.oneOfType;
module_5244 = module_5244_mod;
items1 = [, ];
const obj3 = { uri: module_5244.string };
items1[0] = module_5244.shape(obj3);
items1[1] = module_5244.number;
module_5244 = module_5244_mod;

export default obj;
