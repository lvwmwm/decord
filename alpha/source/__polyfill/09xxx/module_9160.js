// Module ID: 9160
// Function ID: 9161
// Dependencies: [9161, 9162, 9169, 5560]

// Module 9160
import _mod9161 from "module_9161" /* 9161 */;
import _mod9169 from "module_9169" /* 9169 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 9162 */;
import module_5560_mod from "module_5560" /* 5560 */;
import "module_5560";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5560;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod9169), source: oneOfType(items), blurRadius: module_5560.number, defaultSource: module_5560.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5560.bool, fadeDuration: module_5560.number, internal_analyticTag: module_5560.string, onLoadStart: module_5560.func, onError: module_5560.func, onLoad: module_5560.func, onLoadEnd: module_5560.func, testID: module_5560.string, resizeMethod: module_5560.oneOf(["auto", "resize", "scale"]), resizeMode: module_5560.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_9161 = Object.assign(_mod9161);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5560 = module_5560_mod;
oneOfType = module_5560.oneOfType;
module_5560 = module_5560_mod;
const shape = module_5560.shape;
const obj2 = { uri: module_5560.string, headers: module_5560.objectOf(module_5560.string) };
module_5560 = module_5560_mod;
items = [shape(obj2), module_5560.number, ];
module_5560 = module_5560_mod;
const arrayOf = module_5560.arrayOf;
module_5560 = module_5560_mod;
const size = { uri: module_5560.string, width: module_5560.number, height: module_5560.number, headers: module_5560.objectOf(module_5560.string) };
const shape2 = module_5560.shape;
items[2] = arrayOf(shape2(size));
module_5560 = module_5560_mod;
oneOfType2 = module_5560.oneOfType;
module_5560 = module_5560_mod;
items1 = [, ];
const obj3 = { uri: module_5560.string };
items1[0] = module_5560.shape(obj3);
items1[1] = module_5560.number;
module_5560 = module_5560_mod;

export default obj;
