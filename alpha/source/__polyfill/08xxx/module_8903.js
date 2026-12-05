// Module ID: 8903
// Function ID: 8904
// Dependencies: [8893, 8904, 5227, 8890, 8888]

// Module 8903
import normalizeColor from "normalizeColor" /* 8888 */;
import _mod8890 from "module_8890" /* 8890 */;
import _mod8904 from "module_8904" /* 8904 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8893 */;
import "module_5227";
import module_5227_mod from "module_5227" /* 5227 */;

let module_5227;
let module_8904;
const obj = { ellipsizeMode: module_5227.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5227.number, textBreakStrategy: module_5227.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5227.func, onPress: module_5227.func, onLongPress: module_5227.func, pressRetentionOffset: _mod8890, selectable: module_5227.bool, selectionColor: normalizeColor, suppressHighlighting: module_5227.bool, style: module_8904, testID: module_5227.string, nativeID: module_5227.string, allowFontScaling: module_5227.bool, maxFontSizeMultiplier: module_5227.number, accessible: module_5227.bool, adjustsFontSizeToFit: module_5227.bool, minimumFontScale: module_5227.number, disabled: module_5227.bool, dataDetectorType: module_5227.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8904 = DeprecatedStyleSheetPropType(_mod8904);
module_5227 = module_5227_mod;

export default obj;
