// Module ID: 9041
// Function ID: 9042
// Dependencies: [9042, 9043, 9050, 5461]

// Module 9041
import _mod9042 from "module_9042" /* 9042 */;
import _mod9050 from "module_9050" /* 9050 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 9043 */;
import module_5461_mod from "module_5461" /* 5461 */;
import "module_5461";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5461;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod9050), source: oneOfType(items), blurRadius: module_5461.number, defaultSource: module_5461.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5461.bool, fadeDuration: module_5461.number, internal_analyticTag: module_5461.string, onLoadStart: module_5461.func, onError: module_5461.func, onLoad: module_5461.func, onLoadEnd: module_5461.func, testID: module_5461.string, resizeMethod: module_5461.oneOf(["auto", "resize", "scale"]), resizeMode: module_5461.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_9042 = Object.assign(_mod9042);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5461 = module_5461_mod;
oneOfType = module_5461.oneOfType;
module_5461 = module_5461_mod;
const shape = module_5461.shape;
const obj2 = { uri: module_5461.string, headers: module_5461.objectOf(module_5461.string) };
module_5461 = module_5461_mod;
items = [shape(obj2), module_5461.number, ];
module_5461 = module_5461_mod;
const arrayOf = module_5461.arrayOf;
module_5461 = module_5461_mod;
const size = { uri: module_5461.string, width: module_5461.number, height: module_5461.number, headers: module_5461.objectOf(module_5461.string) };
const shape2 = module_5461.shape;
items[2] = arrayOf(shape2(size));
module_5461 = module_5461_mod;
oneOfType2 = module_5461.oneOfType;
module_5461 = module_5461_mod;
items1 = [, ];
const obj3 = { uri: module_5461.string };
items1[0] = module_5461.shape(obj3);
items1[1] = module_5461.number;
module_5461 = module_5461_mod;

export default obj;
