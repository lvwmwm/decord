// Module ID: 8928
// Function ID: 8929
// Dependencies: [8918, 8929, 5244, 8915, 8913]

// Module 8928
import normalizeColor from "normalizeColor" /* 8913 */;
import _mod8915 from "module_8915" /* 8915 */;
import _mod8929 from "module_8929" /* 8929 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8918 */;
import "module_5244";
import module_5244_mod from "module_5244" /* 5244 */;

let module_5244;
let module_8929;
const obj = { ellipsizeMode: module_5244.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5244.number, textBreakStrategy: module_5244.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5244.func, onPress: module_5244.func, onLongPress: module_5244.func, pressRetentionOffset: _mod8915, selectable: module_5244.bool, selectionColor: normalizeColor, suppressHighlighting: module_5244.bool, style: module_8929, testID: module_5244.string, nativeID: module_5244.string, allowFontScaling: module_5244.bool, maxFontSizeMultiplier: module_5244.number, accessible: module_5244.bool, adjustsFontSizeToFit: module_5244.bool, minimumFontScale: module_5244.number, disabled: module_5244.bool, dataDetectorType: module_5244.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8929 = DeprecatedStyleSheetPropType(_mod8929);
module_5244 = module_5244_mod;

export default obj;
