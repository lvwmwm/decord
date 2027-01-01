// Module ID: 9170
// Function ID: 9171
// Dependencies: [9160, 9171, 5560, 9157, 9155]

// Module 9170
import normalizeColor from "normalizeColor" /* 9155 */;
import _mod9157 from "module_9157" /* 9157 */;
import _mod9171 from "module_9171" /* 9171 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 9160 */;
import "module_5560";
import module_5560_mod from "module_5560" /* 5560 */;

let module_5560;
let module_9171;
const obj = { ellipsizeMode: module_5560.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5560.number, textBreakStrategy: module_5560.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5560.func, onPress: module_5560.func, onLongPress: module_5560.func, pressRetentionOffset: _mod9157, selectable: module_5560.bool, selectionColor: normalizeColor, suppressHighlighting: module_5560.bool, style: module_9171, testID: module_5560.string, nativeID: module_5560.string, allowFontScaling: module_5560.bool, maxFontSizeMultiplier: module_5560.number, accessible: module_5560.bool, adjustsFontSizeToFit: module_5560.bool, minimumFontScale: module_5560.number, disabled: module_5560.bool, dataDetectorType: module_5560.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_9171 = DeprecatedStyleSheetPropType(_mod9171);
module_5560 = module_5560_mod;

export default obj;
