// Module ID: 5675
// Function ID: 5676
// Name: Patterns
// Dependencies: [5676, 5677, 5679, 5681, 5682, 5680, 5683]

// Module 5675 (Patterns)
import _modDef5676 from "module_5676" /* 5676 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5677 */;
import _mod5679 from "module_5679" /* 5679 */;
import playHaptic from "playHaptic" /* 5680 */;
import _mod5681 from "module_5681" /* 5681 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5682 */;
import TouchableHaptic from "TouchableHaptic" /* 5683 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5676;
export const useHaptics = _mod5679.useHaptics;
export const Patterns = _mod5681.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5676.trigger;
export const stop = _modDef5676.stop;
export const isSupported = _modDef5676.isSupported;
export const triggerPattern = _modDef5676.triggerPattern;
export const getSystemHapticStatus = _modDef5676.getSystemHapticStatus;
export const setEnabled = _modDef5676.setEnabled;
export const isEnabled = _modDef5676.isEnabled;
export const impact = _modDef5676.impact;
export const playAHAP = _modDef5676.playAHAP;
