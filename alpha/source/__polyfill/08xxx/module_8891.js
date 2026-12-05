// Module ID: 8891
// Function ID: 8892
// Dependencies: [8892, 8893, 8900, 5227]

// Module 8891
import _mod8892 from "module_8892" /* 8892 */;
import _mod8900 from "module_8900" /* 8900 */;
import DeprecatedStyleSheetPropType_mod from "DeprecatedStyleSheetPropType" /* 8893 */;
import module_5227_mod from "module_5227" /* 5227 */;
import "module_5227";

let DeprecatedStyleSheetPropType;
let items;
let items1;
let module_5227;
let oneOfType;
let oneOfType2;
const obj = { style: DeprecatedStyleSheetPropType(_mod8900), source: oneOfType(items), blurRadius: module_5227.number, defaultSource: module_5227.number, loadingIndicatorSource: oneOfType2(items1), progressiveRenderingEnabled: module_5227.bool, fadeDuration: module_5227.number, internal_analyticTag: module_5227.string, onLoadStart: module_5227.func, onError: module_5227.func, onLoad: module_5227.func, onLoadEnd: module_5227.func, testID: module_5227.string, resizeMethod: module_5227.oneOf(["auto", "resize", "scale"]), resizeMode: module_5227.oneOf(["cover", "contain", "stretch", "repeat", "center"]) };
const module_8892 = Object.assign(_mod8892);
DeprecatedStyleSheetPropType = DeprecatedStyleSheetPropType_mod;
module_5227 = module_5227_mod;
oneOfType = module_5227.oneOfType;
module_5227 = module_5227_mod;
const shape = module_5227.shape;
const obj2 = { uri: module_5227.string, headers: module_5227.objectOf(module_5227.string) };
module_5227 = module_5227_mod;
items = [shape(obj2), module_5227.number, ];
module_5227 = module_5227_mod;
const arrayOf = module_5227.arrayOf;
module_5227 = module_5227_mod;
const size = { uri: module_5227.string, width: module_5227.number, height: module_5227.number, headers: module_5227.objectOf(module_5227.string) };
const shape2 = module_5227.shape;
items[2] = arrayOf(shape2(size));
module_5227 = module_5227_mod;
oneOfType2 = module_5227.oneOfType;
module_5227 = module_5227_mod;
items1 = [, ];
const obj3 = { uri: module_5227.string };
items1[0] = module_5227.shape(obj3);
items1[1] = module_5227.number;
module_5227 = module_5227_mod;

export default obj;
