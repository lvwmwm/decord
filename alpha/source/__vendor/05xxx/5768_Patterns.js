// Module ID: 5768
// Function ID: 5769
// Name: Patterns
// Dependencies: [5769, 5770, 5772, 5774, 5775, 5773, 5776]

// Module 5768 (Patterns)
import _modDef5769 from "module_5769" /* 5769 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5770 */;
import _mod5772 from "module_5772" /* 5772 */;
import playHaptic from "playHaptic" /* 5773 */;
import _mod5774 from "module_5774" /* 5774 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5775 */;
import TouchableHaptic from "TouchableHaptic" /* 5776 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5769;
export const useHaptics = _mod5772.useHaptics;
export const Patterns = _mod5774.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5769.trigger;
export const stop = _modDef5769.stop;
export const isSupported = _modDef5769.isSupported;
export const triggerPattern = _modDef5769.triggerPattern;
export const getSystemHapticStatus = _modDef5769.getSystemHapticStatus;
export const setEnabled = _modDef5769.setEnabled;
export const isEnabled = _modDef5769.isEnabled;
export const impact = _modDef5769.impact;
export const playAHAP = _modDef5769.playAHAP;
