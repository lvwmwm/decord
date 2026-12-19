// Module ID: 9053
// Function ID: 9054
// Dependencies: [9043, 9054, 5461, 9040, 9038]

// Module 9053
import normalizeColor from "normalizeColor" /* 9038 */;
import _mod9040 from "module_9040" /* 9040 */;
import _mod9054 from "module_9054" /* 9054 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 9043 */;
import "module_5461";
import module_5461_mod from "module_5461" /* 5461 */;

let module_5461;
let module_9054;
const obj = { ellipsizeMode: module_5461.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5461.number, textBreakStrategy: module_5461.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5461.func, onPress: module_5461.func, onLongPress: module_5461.func, pressRetentionOffset: _mod9040, selectable: module_5461.bool, selectionColor: normalizeColor, suppressHighlighting: module_5461.bool, style: module_9054, testID: module_5461.string, nativeID: module_5461.string, allowFontScaling: module_5461.bool, maxFontSizeMultiplier: module_5461.number, accessible: module_5461.bool, adjustsFontSizeToFit: module_5461.bool, minimumFontScale: module_5461.number, disabled: module_5461.bool, dataDetectorType: module_5461.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_9054 = DeprecatedStyleSheetPropType(_mod9054);
module_5461 = module_5461_mod;

export default obj;
