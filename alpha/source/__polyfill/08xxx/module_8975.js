// Module ID: 8975
// Function ID: 8976
// Dependencies: [8965, 8976, 5282, 8962, 8960]

// Module 8975
import normalizeColor from "normalizeColor" /* 8960 */;
import _mod8962 from "module_8962" /* 8962 */;
import _mod8976 from "module_8976" /* 8976 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8965 */;
import "module_5282";
import module_5282_mod from "module_5282" /* 5282 */;

let module_5282;
let module_8976;
const obj = { ellipsizeMode: module_5282.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5282.number, textBreakStrategy: module_5282.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5282.func, onPress: module_5282.func, onLongPress: module_5282.func, pressRetentionOffset: _mod8962, selectable: module_5282.bool, selectionColor: normalizeColor, suppressHighlighting: module_5282.bool, style: module_8976, testID: module_5282.string, nativeID: module_5282.string, allowFontScaling: module_5282.bool, maxFontSizeMultiplier: module_5282.number, accessible: module_5282.bool, adjustsFontSizeToFit: module_5282.bool, minimumFontScale: module_5282.number, disabled: module_5282.bool, dataDetectorType: module_5282.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8976 = DeprecatedStyleSheetPropType(_mod8976);
module_5282 = module_5282_mod;

export default obj;
