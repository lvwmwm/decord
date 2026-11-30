// Module ID: 8896
// Function ID: 8897
// Dependencies: [8897, 8898, 8905, 5085]

// Module 8896
import _mod8897 from "module_8897" /* 8897 */;
import _mod8905 from "module_8905" /* 8905 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 8898 */;
import module_5085_mod from "module_5085" /* 5085 */;
import "module_5085";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5085;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod8905), source: oneOfType(items), blurRadius: module_5085.number, defaultSource: module_5085.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5085.bool, fadeDuration: module_5085.number, internal_analyticTag: module_5085.string, onLoadStart: module_5085.func, onError: module_5085.func, onLoad: module_5085.func, onLoadEnd: module_5085.func, testID: module_5085.string, resizeMethod: module_5085.oneOf(["auto", "resize", "scale"]), resizeMode: module_5085.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_8897 = Object.assign(_mod8897);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5085 = module_5085_mod;
oneOfType = module_5085.oneOfType;
module_5085 = module_5085_mod;
const shape = module_5085.shape;
const obj2 = { uri: module_5085.string, headers: module_5085.objectOf(module_5085.string) };
module_5085 = module_5085_mod;
items = [shape(obj2), module_5085.number, ];
module_5085 = module_5085_mod;
const arrayOf = module_5085.arrayOf;
module_5085 = module_5085_mod;
const size = { uri: module_5085.string, width: module_5085.number, height: module_5085.number, headers: module_5085.objectOf(module_5085.string) };
const shape2 = module_5085.shape;
items[2] = arrayOf(shape2(size));
module_5085 = module_5085_mod;
oneOfType2 = module_5085.oneOfType;
module_5085 = module_5085_mod;
items1 = [, ];
const obj3 = { uri: module_5085.string };
items1[0] = module_5085.shape(obj3);
items1[1] = module_5085.number;
module_5085 = module_5085_mod;

export default obj;
