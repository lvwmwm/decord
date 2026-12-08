// Module ID: 8912
// Function ID: 8913
// Dependencies: [8902, 8913, 5230, 8899, 8897]

// Module 8912
import normalizeColor from "normalizeColor" /* 8897 */;
import _mod8899 from "module_8899" /* 8899 */;
import _mod8913 from "module_8913" /* 8913 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8902 */;
import "module_5230";
import module_5230_mod from "module_5230" /* 5230 */;

let module_5230;
let module_8913;
const obj = { ellipsizeMode: module_5230.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5230.number, textBreakStrategy: module_5230.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5230.func, onPress: module_5230.func, onLongPress: module_5230.func, pressRetentionOffset: _mod8899, selectable: module_5230.bool, selectionColor: normalizeColor, suppressHighlighting: module_5230.bool, style: module_8913, testID: module_5230.string, nativeID: module_5230.string, allowFontScaling: module_5230.bool, maxFontSizeMultiplier: module_5230.number, accessible: module_5230.bool, adjustsFontSizeToFit: module_5230.bool, minimumFontScale: module_5230.number, disabled: module_5230.bool, dataDetectorType: module_5230.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8913 = DeprecatedStyleSheetPropType(_mod8913);
module_5230 = module_5230_mod;

export default obj;
