// Module ID: 9081
// Function ID: 9082
// Dependencies: [9071, 9082, 5489, 9068, 9066]

// Module 9081
import normalizeColor from "normalizeColor" /* 9066 */;
import _mod9068 from "module_9068" /* 9068 */;
import _mod9082 from "module_9082" /* 9082 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 9071 */;
import "module_5489";
import module_5489_mod from "module_5489" /* 5489 */;

let module_5489;
let module_9082;
const obj = { ellipsizeMode: module_5489.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5489.number, textBreakStrategy: module_5489.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5489.func, onPress: module_5489.func, onLongPress: module_5489.func, pressRetentionOffset: _mod9068, selectable: module_5489.bool, selectionColor: normalizeColor, suppressHighlighting: module_5489.bool, style: module_9082, testID: module_5489.string, nativeID: module_5489.string, allowFontScaling: module_5489.bool, maxFontSizeMultiplier: module_5489.number, accessible: module_5489.bool, adjustsFontSizeToFit: module_5489.bool, minimumFontScale: module_5489.number, disabled: module_5489.bool, dataDetectorType: module_5489.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_9082 = DeprecatedStyleSheetPropType(_mod9082);
module_5489 = module_5489_mod;

export default obj;
