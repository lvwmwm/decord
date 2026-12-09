// Module ID: 8906
// Function ID: 8907
// Dependencies: [8896, 8907, 5229, 8893, 8891]

// Module 8906
import normalizeColor from "normalizeColor" /* 8891 */;
import _mod8893 from "module_8893" /* 8893 */;
import _mod8907 from "module_8907" /* 8907 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8896 */;
import "module_5229";
import module_5229_mod from "module_5229" /* 5229 */;

let module_5229;
let module_8907;
const obj = { ellipsizeMode: module_5229.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5229.number, textBreakStrategy: module_5229.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5229.func, onPress: module_5229.func, onLongPress: module_5229.func, pressRetentionOffset: _mod8893, selectable: module_5229.bool, selectionColor: normalizeColor, suppressHighlighting: module_5229.bool, style: module_8907, testID: module_5229.string, nativeID: module_5229.string, allowFontScaling: module_5229.bool, maxFontSizeMultiplier: module_5229.number, accessible: module_5229.bool, adjustsFontSizeToFit: module_5229.bool, minimumFontScale: module_5229.number, disabled: module_5229.bool, dataDetectorType: module_5229.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8907 = DeprecatedStyleSheetPropType(_mod8907);
module_5229 = module_5229_mod;

export default obj;
