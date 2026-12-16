// Module ID: 5744
// Function ID: 5745
// Name: Patterns
// Dependencies: [5745, 5746, 5748, 5750, 5751, 5749, 5752]

// Module 5744 (Patterns)
import _modDef5745 from "module_5745" /* 5745 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5746 */;
import _mod5748 from "module_5748" /* 5748 */;
import playHaptic from "playHaptic" /* 5749 */;
import _mod5750 from "module_5750" /* 5750 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5751 */;
import TouchableHaptic from "TouchableHaptic" /* 5752 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5745;
export const useHaptics = _mod5748.useHaptics;
export const Patterns = _mod5750.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5745.trigger;
export const stop = _modDef5745.stop;
export const isSupported = _modDef5745.isSupported;
export const triggerPattern = _modDef5745.triggerPattern;
export const getSystemHapticStatus = _modDef5745.getSystemHapticStatus;
export const setEnabled = _modDef5745.setEnabled;
export const isEnabled = _modDef5745.isEnabled;
export const impact = _modDef5745.impact;
export const playAHAP = _modDef5745.playAHAP;
