// Module ID: 8904
// Function ID: 8905
// Dependencies: [8894, 8905, 5227, 8891, 8889]

// Module 8904
import normalizeColor from "normalizeColor" /* 8889 */;
import _mod8891 from "module_8891" /* 8891 */;
import _mod8905 from "module_8905" /* 8905 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8894 */;
import "module_5227";
import module_5227_mod from "module_5227" /* 5227 */;

let module_5227;
let module_8905;
const obj = { ellipsizeMode: module_5227.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5227.number, textBreakStrategy: module_5227.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5227.func, onPress: module_5227.func, onLongPress: module_5227.func, pressRetentionOffset: _mod8891, selectable: module_5227.bool, selectionColor: normalizeColor, suppressHighlighting: module_5227.bool, style: module_8905, testID: module_5227.string, nativeID: module_5227.string, allowFontScaling: module_5227.bool, maxFontSizeMultiplier: module_5227.number, accessible: module_5227.bool, adjustsFontSizeToFit: module_5227.bool, minimumFontScale: module_5227.number, disabled: module_5227.bool, dataDetectorType: module_5227.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8905 = DeprecatedStyleSheetPropType(_mod8905);
module_5227 = module_5227_mod;

export default obj;
