// Module ID: 8964
// Function ID: 8965
// Dependencies: [8954, 8965, 5278, 8951, 8949]

// Module 8964
import normalizeColor from "normalizeColor" /* 8949 */;
import _mod8951 from "module_8951" /* 8951 */;
import _mod8965 from "module_8965" /* 8965 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8954 */;
import "module_5278";
import module_5278_mod from "module_5278" /* 5278 */;

let module_5278;
let module_8965;
const obj = { ellipsizeMode: module_5278.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5278.number, textBreakStrategy: module_5278.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5278.func, onPress: module_5278.func, onLongPress: module_5278.func, pressRetentionOffset: _mod8951, selectable: module_5278.bool, selectionColor: normalizeColor, suppressHighlighting: module_5278.bool, style: module_8965, testID: module_5278.string, nativeID: module_5278.string, allowFontScaling: module_5278.bool, maxFontSizeMultiplier: module_5278.number, accessible: module_5278.bool, adjustsFontSizeToFit: module_5278.bool, minimumFontScale: module_5278.number, disabled: module_5278.bool, dataDetectorType: module_5278.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8965 = DeprecatedStyleSheetPropType(_mod8965);
module_5278 = module_5278_mod;

export default obj;
