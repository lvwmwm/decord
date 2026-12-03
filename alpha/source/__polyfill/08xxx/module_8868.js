// Module ID: 8868
// Function ID: 8869
// Dependencies: [8858, 8869, 5195, 8855, 8853]

// Module 8868
import normalizeColor from "normalizeColor" /* 8853 */;
import _mod8855 from "module_8855" /* 8855 */;
import _mod8869 from "module_8869" /* 8869 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8858 */;
import "module_5195";
import module_5195_mod from "module_5195" /* 5195 */;

let module_5195;
let module_8869;
const obj = { ellipsizeMode: module_5195.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5195.number, textBreakStrategy: module_5195.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5195.func, onPress: module_5195.func, onLongPress: module_5195.func, pressRetentionOffset: _mod8855, selectable: module_5195.bool, selectionColor: normalizeColor, suppressHighlighting: module_5195.bool, style: module_8869, testID: module_5195.string, nativeID: module_5195.string, allowFontScaling: module_5195.bool, maxFontSizeMultiplier: module_5195.number, accessible: module_5195.bool, adjustsFontSizeToFit: module_5195.bool, minimumFontScale: module_5195.number, disabled: module_5195.bool, dataDetectorType: module_5195.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8869 = DeprecatedStyleSheetPropType(_mod8869);
module_5195 = module_5195_mod;

export default obj;
