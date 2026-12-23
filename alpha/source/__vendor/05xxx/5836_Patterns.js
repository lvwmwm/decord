// Module ID: 5836
// Function ID: 5837
// Name: Patterns
// Dependencies: [5837, 5838, 5840, 5842, 5843, 5841, 5844]

// Module 5836 (Patterns)
import _modDef5837 from "module_5837" /* 5837 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5838 */;
import _mod5840 from "module_5840" /* 5840 */;
import playHaptic from "playHaptic" /* 5841 */;
import _mod5842 from "module_5842" /* 5842 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5843 */;
import TouchableHaptic from "TouchableHaptic" /* 5844 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5837;
export const useHaptics = _mod5840.useHaptics;
export const Patterns = _mod5842.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5837.trigger;
export const stop = _modDef5837.stop;
export const isSupported = _modDef5837.isSupported;
export const triggerPattern = _modDef5837.triggerPattern;
export const getSystemHapticStatus = _modDef5837.getSystemHapticStatus;
export const setEnabled = _modDef5837.setEnabled;
export const isEnabled = _modDef5837.isEnabled;
export const impact = _modDef5837.impact;
export const playAHAP = _modDef5837.playAHAP;
