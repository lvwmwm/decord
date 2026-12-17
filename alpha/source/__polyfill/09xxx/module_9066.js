// Module ID: 9066
// Function ID: 9067
// Dependencies: [9056, 9067, 5355, 9053, 9051]

// Module 9066
import normalizeColor from "normalizeColor" /* 9051 */;
import _mod9053 from "module_9053" /* 9053 */;
import _mod9067 from "module_9067" /* 9067 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 9056 */;
import "module_5355";
import module_5355_mod from "module_5355" /* 5355 */;

let module_5355;
let module_9067;
const obj = { ellipsizeMode: module_5355.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5355.number, textBreakStrategy: module_5355.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5355.func, onPress: module_5355.func, onLongPress: module_5355.func, pressRetentionOffset: _mod9053, selectable: module_5355.bool, selectionColor: normalizeColor, suppressHighlighting: module_5355.bool, style: module_9067, testID: module_5355.string, nativeID: module_5355.string, allowFontScaling: module_5355.bool, maxFontSizeMultiplier: module_5355.number, accessible: module_5355.bool, adjustsFontSizeToFit: module_5355.bool, minimumFontScale: module_5355.number, disabled: module_5355.bool, dataDetectorType: module_5355.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_9067 = DeprecatedStyleSheetPropType(_mod9067);
module_5355 = module_5355_mod;

export default obj;
