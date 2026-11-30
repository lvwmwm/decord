// Module ID: 8908
// Function ID: 8909
// Dependencies: [8898, 8909, 5085, 8895, 8893]

// Module 8908
import normalizeColor from "normalizeColor" /* 8893 */;
import _mod8895 from "module_8895" /* 8895 */;
import _mod8909 from "module_8909" /* 8909 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8898 */;
import "module_5085";
import module_5085_mod from "module_5085" /* 5085 */;

let module_5085;
let module_8909;
const obj = { ellipsizeMode: module_5085.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5085.number, textBreakStrategy: module_5085.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5085.func, onPress: module_5085.func, onLongPress: module_5085.func, pressRetentionOffset: _mod8895, selectable: module_5085.bool, selectionColor: normalizeColor, suppressHighlighting: module_5085.bool, style: module_8909, testID: module_5085.string, nativeID: module_5085.string, allowFontScaling: module_5085.bool, maxFontSizeMultiplier: module_5085.number, accessible: module_5085.bool, adjustsFontSizeToFit: module_5085.bool, minimumFontScale: module_5085.number, disabled: module_5085.bool, dataDetectorType: module_5085.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8909 = DeprecatedStyleSheetPropType(_mod8909);
module_5085 = module_5085_mod;

export default obj;
