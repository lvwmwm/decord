// Module ID: 5839
// Function ID: 5840
// Name: Patterns
// Dependencies: [5840, 5841, 5843, 5845, 5846, 5844, 5847]

// Module 5839 (Patterns)
import _modDef5840 from "module_5840" /* 5840 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5841 */;
import _mod5843 from "module_5843" /* 5843 */;
import playHaptic from "playHaptic" /* 5844 */;
import _mod5845 from "module_5845" /* 5845 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5846 */;
import TouchableHaptic from "TouchableHaptic" /* 5847 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5840;
export const useHaptics = _mod5843.useHaptics;
export const Patterns = _mod5845.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5840.trigger;
export const stop = _modDef5840.stop;
export const isSupported = _modDef5840.isSupported;
export const triggerPattern = _modDef5840.triggerPattern;
export const getSystemHapticStatus = _modDef5840.getSystemHapticStatus;
export const setEnabled = _modDef5840.setEnabled;
export const isEnabled = _modDef5840.isEnabled;
export const impact = _modDef5840.impact;
export const playAHAP = _modDef5840.playAHAP;
