// Module ID: 8932
// Function ID: 8933
// Dependencies: [8922, 8933, 5259, 8919, 8917]

// Module 8932
import normalizeColor from "normalizeColor" /* 8917 */;
import _mod8919 from "module_8919" /* 8919 */;
import _mod8933 from "module_8933" /* 8933 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8922 */;
import "module_5259";
import module_5259_mod from "module_5259" /* 5259 */;

let module_5259;
let module_8933;
const obj = { ellipsizeMode: module_5259.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5259.number, textBreakStrategy: module_5259.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5259.func, onPress: module_5259.func, onLongPress: module_5259.func, pressRetentionOffset: _mod8919, selectable: module_5259.bool, selectionColor: normalizeColor, suppressHighlighting: module_5259.bool, style: module_8933, testID: module_5259.string, nativeID: module_5259.string, allowFontScaling: module_5259.bool, maxFontSizeMultiplier: module_5259.number, accessible: module_5259.bool, adjustsFontSizeToFit: module_5259.bool, minimumFontScale: module_5259.number, disabled: module_5259.bool, dataDetectorType: module_5259.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8933 = DeprecatedStyleSheetPropType(_mod8933);
module_5259 = module_5259_mod;

export default obj;
