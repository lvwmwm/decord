// Module ID: 8919
// Function ID: 8920
// Dependencies: [8920, 8921, 8928, 5259]

// Module 8919
import _mod8920 from "module_8920" /* 8920 */;
import _mod8928 from "module_8928" /* 8928 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 8921 */;
import module_5259_mod from "module_5259" /* 5259 */;
import "module_5259";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5259;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod8928), source: oneOfType(items), blurRadius: module_5259.number, defaultSource: module_5259.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5259.bool, fadeDuration: module_5259.number, internal_analyticTag: module_5259.string, onLoadStart: module_5259.func, onError: module_5259.func, onLoad: module_5259.func, onLoadEnd: module_5259.func, testID: module_5259.string, resizeMethod: module_5259.oneOf(["auto", "resize", "scale"]), resizeMode: module_5259.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_8920 = Object.assign(_mod8920);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5259 = module_5259_mod;
oneOfType = module_5259.oneOfType;
module_5259 = module_5259_mod;
const shape = module_5259.shape;
const obj2 = { uri: module_5259.string, headers: module_5259.objectOf(module_5259.string) };
module_5259 = module_5259_mod;
items = [shape(obj2), module_5259.number, ];
module_5259 = module_5259_mod;
const arrayOf = module_5259.arrayOf;
module_5259 = module_5259_mod;
const size = { uri: module_5259.string, width: module_5259.number, height: module_5259.number, headers: module_5259.objectOf(module_5259.string) };
const shape2 = module_5259.shape;
items[2] = arrayOf(shape2(size));
module_5259 = module_5259_mod;
oneOfType2 = module_5259.oneOfType;
module_5259 = module_5259_mod;
items1 = [, ];
const obj3 = { uri: module_5259.string };
items1[0] = module_5259.shape(obj3);
items1[1] = module_5259.number;
module_5259 = module_5259_mod;

export default obj;
