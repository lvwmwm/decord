// Module ID: 5672
// Function ID: 5673
// Name: Patterns
// Dependencies: [5673, 5674, 5676, 5678, 5679, 5677, 5680]

// Module 5672 (Patterns)
import _modDef5673 from "module_5673" /* 5673 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5674 */;
import _mod5676 from "module_5676" /* 5676 */;
import playHaptic from "playHaptic" /* 5677 */;
import _mod5678 from "module_5678" /* 5678 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5679 */;
import TouchableHaptic from "TouchableHaptic" /* 5680 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5673;
export const useHaptics = _mod5676.useHaptics;
export const Patterns = _mod5678.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5673.trigger;
export const stop = _modDef5673.stop;
export const isSupported = _modDef5673.isSupported;
export const triggerPattern = _modDef5673.triggerPattern;
export const getSystemHapticStatus = _modDef5673.getSystemHapticStatus;
export const setEnabled = _modDef5673.setEnabled;
export const isEnabled = _modDef5673.isEnabled;
export const impact = _modDef5673.impact;
export const playAHAP = _modDef5673.playAHAP;
