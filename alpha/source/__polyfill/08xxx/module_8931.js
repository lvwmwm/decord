// Module ID: 8931
// Function ID: 8932
// Dependencies: [8921, 8932, 5259, 8918, 8916]

// Module 8931
import normalizeColor from "normalizeColor" /* 8916 */;
import _mod8918 from "module_8918" /* 8918 */;
import _mod8932 from "module_8932" /* 8932 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8921 */;
import "module_5259";
import module_5259_mod from "module_5259" /* 5259 */;

let module_5259;
let module_8932;
const obj = { ellipsizeMode: module_5259.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5259.number, textBreakStrategy: module_5259.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5259.func, onPress: module_5259.func, onLongPress: module_5259.func, pressRetentionOffset: _mod8918, selectable: module_5259.bool, selectionColor: normalizeColor, suppressHighlighting: module_5259.bool, style: module_8932, testID: module_5259.string, nativeID: module_5259.string, allowFontScaling: module_5259.bool, maxFontSizeMultiplier: module_5259.number, accessible: module_5259.bool, adjustsFontSizeToFit: module_5259.bool, minimumFontScale: module_5259.number, disabled: module_5259.bool, dataDetectorType: module_5259.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8932 = DeprecatedStyleSheetPropType(_mod8932);
module_5259 = module_5259_mod;

export default obj;
