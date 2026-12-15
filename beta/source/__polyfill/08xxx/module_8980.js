// Module ID: 8980
// Function ID: 8981
// Dependencies: [8970, 8981, 5284, 8967, 8965]

// Module 8980
import normalizeColor from "normalizeColor" /* 8965 */;
import _mod8967 from "module_8967" /* 8967 */;
import _mod8981 from "module_8981" /* 8981 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8970 */;
import "module_5284";
import module_5284_mod from "module_5284" /* 5284 */;

let module_5284;
let module_8981;
const obj = { ellipsizeMode: module_5284.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5284.number, textBreakStrategy: module_5284.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5284.func, onPress: module_5284.func, onLongPress: module_5284.func, pressRetentionOffset: _mod8967, selectable: module_5284.bool, selectionColor: normalizeColor, suppressHighlighting: module_5284.bool, style: module_8981, testID: module_5284.string, nativeID: module_5284.string, allowFontScaling: module_5284.bool, maxFontSizeMultiplier: module_5284.number, accessible: module_5284.bool, adjustsFontSizeToFit: module_5284.bool, minimumFontScale: module_5284.number, disabled: module_5284.bool, dataDetectorType: module_5284.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8981 = DeprecatedStyleSheetPropType(_mod8981);
module_5284 = module_5284_mod;

export default obj;
