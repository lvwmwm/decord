// Module ID: 8965
// Function ID: 8966
// Dependencies: [8955, 8966, 5142, 8952, 8950]

// Module 8965
import normalizeColor from "normalizeColor" /* 8950 */;
import _mod8952 from "module_8952" /* 8952 */;
import _mod8966 from "module_8966" /* 8966 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8955 */;
import "module_5142";
import module_5142_mod from "module_5142" /* 5142 */;

let module_5142;
let module_8966;
const obj = { ellipsizeMode: module_5142.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5142.number, textBreakStrategy: module_5142.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5142.func, onPress: module_5142.func, onLongPress: module_5142.func, pressRetentionOffset: _mod8952, selectable: module_5142.bool, selectionColor: normalizeColor, suppressHighlighting: module_5142.bool, style: module_8966, testID: module_5142.string, nativeID: module_5142.string, allowFontScaling: module_5142.bool, maxFontSizeMultiplier: module_5142.number, accessible: module_5142.bool, adjustsFontSizeToFit: module_5142.bool, minimumFontScale: module_5142.number, disabled: module_5142.bool, dataDetectorType: module_5142.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8966 = DeprecatedStyleSheetPropType(_mod8966);
module_5142 = module_5142_mod;

export default obj;
