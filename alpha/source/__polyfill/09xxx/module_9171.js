// Module ID: 9171
// Function ID: 9172
// Dependencies: [9161, 9172, 5560, 9158, 9156]

// Module 9171
import normalizeColor from "normalizeColor" /* 9156 */;
import _mod9158 from "module_9158" /* 9158 */;
import _mod9172 from "module_9172" /* 9172 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 9161 */;
import "module_5560";
import module_5560_mod from "module_5560" /* 5560 */;

let module_5560;
let module_9172;
const obj = { ellipsizeMode: module_5560.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5560.number, textBreakStrategy: module_5560.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5560.func, onPress: module_5560.func, onLongPress: module_5560.func, pressRetentionOffset: _mod9158, selectable: module_5560.bool, selectionColor: normalizeColor, suppressHighlighting: module_5560.bool, style: module_9172, testID: module_5560.string, nativeID: module_5560.string, allowFontScaling: module_5560.bool, maxFontSizeMultiplier: module_5560.number, accessible: module_5560.bool, adjustsFontSizeToFit: module_5560.bool, minimumFontScale: module_5560.number, disabled: module_5560.bool, dataDetectorType: module_5560.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_9172 = DeprecatedStyleSheetPropType(_mod9172);
module_5560 = module_5560_mod;

export default obj;
