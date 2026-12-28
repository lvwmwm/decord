// Module ID: 9172
// Function ID: 9173
// Dependencies: [9162, 9173, 5560, 9159, 9157]

// Module 9172
import normalizeColor from "normalizeColor" /* 9157 */;
import _mod9159 from "module_9159" /* 9159 */;
import _mod9173 from "module_9173" /* 9173 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 9162 */;
import "module_5560";
import module_5560_mod from "module_5560" /* 5560 */;

let module_5560;
let module_9173;
const obj = { ellipsizeMode: module_5560.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5560.number, textBreakStrategy: module_5560.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5560.func, onPress: module_5560.func, onLongPress: module_5560.func, pressRetentionOffset: _mod9159, selectable: module_5560.bool, selectionColor: normalizeColor, suppressHighlighting: module_5560.bool, style: module_9173, testID: module_5560.string, nativeID: module_5560.string, allowFontScaling: module_5560.bool, maxFontSizeMultiplier: module_5560.number, accessible: module_5560.bool, adjustsFontSizeToFit: module_5560.bool, minimumFontScale: module_5560.number, disabled: module_5560.bool, dataDetectorType: module_5560.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_9173 = DeprecatedStyleSheetPropType(_mod9173);
module_5560 = module_5560_mod;

export default obj;
