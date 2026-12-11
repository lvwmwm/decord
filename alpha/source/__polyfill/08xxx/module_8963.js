// Module ID: 8963
// Function ID: 8964
// Dependencies: [8964, 8965, 8972, 5282]

// Module 8963
import _mod8964 from "module_8964" /* 8964 */;
import _mod8972 from "module_8972" /* 8972 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 8965 */;
import module_5282_mod from "module_5282" /* 5282 */;
import "module_5282";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5282;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod8972), source: oneOfType(items), blurRadius: module_5282.number, defaultSource: module_5282.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5282.bool, fadeDuration: module_5282.number, internal_analyticTag: module_5282.string, onLoadStart: module_5282.func, onError: module_5282.func, onLoad: module_5282.func, onLoadEnd: module_5282.func, testID: module_5282.string, resizeMethod: module_5282.oneOf(["auto", "resize", "scale"]), resizeMode: module_5282.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_8964 = Object.assign(_mod8964);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5282 = module_5282_mod;
oneOfType = module_5282.oneOfType;
module_5282 = module_5282_mod;
const shape = module_5282.shape;
const obj2 = { uri: module_5282.string, headers: module_5282.objectOf(module_5282.string) };
module_5282 = module_5282_mod;
items = [shape(obj2), module_5282.number, ];
module_5282 = module_5282_mod;
const arrayOf = module_5282.arrayOf;
module_5282 = module_5282_mod;
const size = { uri: module_5282.string, width: module_5282.number, height: module_5282.number, headers: module_5282.objectOf(module_5282.string) };
const shape2 = module_5282.shape;
items[2] = arrayOf(shape2(size));
module_5282 = module_5282_mod;
oneOfType2 = module_5282.oneOfType;
module_5282 = module_5282_mod;
items1 = [, ];
const obj3 = { uri: module_5282.string };
items1[0] = module_5282.shape(obj3);
items1[1] = module_5282.number;
module_5282 = module_5282_mod;

export default obj;
