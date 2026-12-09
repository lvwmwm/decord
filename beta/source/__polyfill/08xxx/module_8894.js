// Module ID: 8894
// Function ID: 8895
// Dependencies: [8895, 8896, 8903, 5229]

// Module 8894
import _mod8895 from "module_8895" /* 8895 */;
import _mod8903 from "module_8903" /* 8903 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 8896 */;
import module_5229_mod from "module_5229" /* 5229 */;
import "module_5229";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5229;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod8903), source: oneOfType(items), blurRadius: module_5229.number, defaultSource: module_5229.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5229.bool, fadeDuration: module_5229.number, internal_analyticTag: module_5229.string, onLoadStart: module_5229.func, onError: module_5229.func, onLoad: module_5229.func, onLoadEnd: module_5229.func, testID: module_5229.string, resizeMethod: module_5229.oneOf(["auto", "resize", "scale"]), resizeMode: module_5229.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_8895 = Object.assign(_mod8895);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5229 = module_5229_mod;
oneOfType = module_5229.oneOfType;
module_5229 = module_5229_mod;
const shape = module_5229.shape;
const obj2 = { uri: module_5229.string, headers: module_5229.objectOf(module_5229.string) };
module_5229 = module_5229_mod;
items = [shape(obj2), module_5229.number, ];
module_5229 = module_5229_mod;
const arrayOf = module_5229.arrayOf;
module_5229 = module_5229_mod;
const size = { uri: module_5229.string, width: module_5229.number, height: module_5229.number, headers: module_5229.objectOf(module_5229.string) };
const shape2 = module_5229.shape;
items[2] = arrayOf(shape2(size));
module_5229 = module_5229_mod;
oneOfType2 = module_5229.oneOfType;
module_5229 = module_5229_mod;
items1 = [, ];
const obj3 = { uri: module_5229.string };
items1[0] = module_5229.shape(obj3);
items1[1] = module_5229.number;
module_5229 = module_5229_mod;

export default obj;
