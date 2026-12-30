// Module ID: 9169
// Function ID: 9170
// Dependencies: [9159, 9170, 5560, 9156, 9154]

// Module 9169
import normalizeColor from "normalizeColor" /* 9154 */;
import _mod9156 from "module_9156" /* 9156 */;
import _mod9170 from "module_9170" /* 9170 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 9159 */;
import "module_5560";
import module_5560_mod from "module_5560" /* 5560 */;

let module_5560;
let module_9170;
const obj = { ellipsizeMode: module_5560.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5560.number, textBreakStrategy: module_5560.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5560.func, onPress: module_5560.func, onLongPress: module_5560.func, pressRetentionOffset: _mod9156, selectable: module_5560.bool, selectionColor: normalizeColor, suppressHighlighting: module_5560.bool, style: module_9170, testID: module_5560.string, nativeID: module_5560.string, allowFontScaling: module_5560.bool, maxFontSizeMultiplier: module_5560.number, accessible: module_5560.bool, adjustsFontSizeToFit: module_5560.bool, minimumFontScale: module_5560.number, disabled: module_5560.bool, dataDetectorType: module_5560.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_9170 = DeprecatedStyleSheetPropType(_mod9170);
module_5560 = module_5560_mod;

export default obj;
