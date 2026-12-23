// Module ID: 5838
// Function ID: 5839
// Name: Patterns
// Dependencies: [5839, 5840, 5842, 5844, 5845, 5843, 5846]

// Module 5838 (Patterns)
import _modDef5839 from "module_5839" /* 5839 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5840 */;
import _mod5842 from "module_5842" /* 5842 */;
import playHaptic from "playHaptic" /* 5843 */;
import _mod5844 from "module_5844" /* 5844 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5845 */;
import TouchableHaptic from "TouchableHaptic" /* 5846 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5839;
export const useHaptics = _mod5842.useHaptics;
export const Patterns = _mod5844.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5839.trigger;
export const stop = _modDef5839.stop;
export const isSupported = _modDef5839.isSupported;
export const triggerPattern = _modDef5839.triggerPattern;
export const getSystemHapticStatus = _modDef5839.getSystemHapticStatus;
export const setEnabled = _modDef5839.setEnabled;
export const isEnabled = _modDef5839.isEnabled;
export const impact = _modDef5839.impact;
export const playAHAP = _modDef5839.playAHAP;
