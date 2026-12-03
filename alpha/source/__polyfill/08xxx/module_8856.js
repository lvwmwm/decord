// Module ID: 8856
// Function ID: 8857
// Dependencies: [8857, 8858, 8865, 5195]

// Module 8856
import _mod8857 from "module_8857" /* 8857 */;
import _mod8865 from "module_8865" /* 8865 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 8858 */;
import module_5195_mod from "module_5195" /* 5195 */;
import "module_5195";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5195;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod8865), source: oneOfType(items), blurRadius: module_5195.number, defaultSource: module_5195.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5195.bool, fadeDuration: module_5195.number, internal_analyticTag: module_5195.string, onLoadStart: module_5195.func, onError: module_5195.func, onLoad: module_5195.func, onLoadEnd: module_5195.func, testID: module_5195.string, resizeMethod: module_5195.oneOf(["auto", "resize", "scale"]), resizeMode: module_5195.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_8857 = Object.assign(_mod8857);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5195 = module_5195_mod;
oneOfType = module_5195.oneOfType;
module_5195 = module_5195_mod;
const shape = module_5195.shape;
const obj2 = { uri: module_5195.string, headers: module_5195.objectOf(module_5195.string) };
module_5195 = module_5195_mod;
items = [shape(obj2), module_5195.number, ];
module_5195 = module_5195_mod;
const arrayOf = module_5195.arrayOf;
module_5195 = module_5195_mod;
const size = { uri: module_5195.string, width: module_5195.number, height: module_5195.number, headers: module_5195.objectOf(module_5195.string) };
const shape2 = module_5195.shape;
items[2] = arrayOf(shape2(size));
module_5195 = module_5195_mod;
oneOfType2 = module_5195.oneOfType;
module_5195 = module_5195_mod;
items1 = [, ];
const obj3 = { uri: module_5195.string };
items1[0] = module_5195.shape(obj3);
items1[1] = module_5195.number;
module_5195 = module_5195_mod;

export default obj;
