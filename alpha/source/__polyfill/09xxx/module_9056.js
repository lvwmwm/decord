// Module ID: 9056
// Function ID: 9057
// Dependencies: [9046, 9057, 5350, 9043, 9041]

// Module 9056
import normalizeColor from "normalizeColor" /* 9041 */;
import _mod9043 from "module_9043" /* 9043 */;
import _mod9057 from "module_9057" /* 9057 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 9046 */;
import "module_5350";
import module_5350_mod from "module_5350" /* 5350 */;

let module_5350;
let module_9057;
const obj = { ellipsizeMode: module_5350.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5350.number, textBreakStrategy: module_5350.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5350.func, onPress: module_5350.func, onLongPress: module_5350.func, pressRetentionOffset: _mod9043, selectable: module_5350.bool, selectionColor: normalizeColor, suppressHighlighting: module_5350.bool, style: module_9057, testID: module_5350.string, nativeID: module_5350.string, allowFontScaling: module_5350.bool, maxFontSizeMultiplier: module_5350.number, accessible: module_5350.bool, adjustsFontSizeToFit: module_5350.bool, minimumFontScale: module_5350.number, disabled: module_5350.bool, dataDetectorType: module_5350.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_9057 = DeprecatedStyleSheetPropType(_mod9057);
module_5350 = module_5350_mod;

export default obj;
