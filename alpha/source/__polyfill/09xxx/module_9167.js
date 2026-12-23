// Module ID: 9167
// Function ID: 9168
// Dependencies: [9157, 9168, 5558, 9154, 9152]

// Module 9167
import normalizeColor from "normalizeColor" /* 9152 */;
import _mod9154 from "module_9154" /* 9154 */;
import _mod9168 from "module_9168" /* 9168 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 9157 */;
import "module_5558";
import module_5558_mod from "module_5558" /* 5558 */;

let module_5558;
let module_9168;
const obj = { ellipsizeMode: module_5558.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5558.number, textBreakStrategy: module_5558.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5558.func, onPress: module_5558.func, onLongPress: module_5558.func, pressRetentionOffset: _mod9154, selectable: module_5558.bool, selectionColor: normalizeColor, suppressHighlighting: module_5558.bool, style: module_9168, testID: module_5558.string, nativeID: module_5558.string, allowFontScaling: module_5558.bool, maxFontSizeMultiplier: module_5558.number, accessible: module_5558.bool, adjustsFontSizeToFit: module_5558.bool, minimumFontScale: module_5558.number, disabled: module_5558.bool, dataDetectorType: module_5558.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_9168 = DeprecatedStyleSheetPropType(_mod9168);
module_5558 = module_5558_mod;

export default obj;
