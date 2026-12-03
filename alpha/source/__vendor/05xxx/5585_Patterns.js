// Module ID: 5585
// Function ID: 5586
// Name: Patterns
// Dependencies: [5586, 5587, 5589, 5591, 5592, 5590, 5593]

// Module 5585 (Patterns)
import _modDef5586 from "module_5586" /* 5586 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5587 */;
import _mod5589 from "module_5589" /* 5589 */;
import playHaptic from "playHaptic" /* 5590 */;
import _mod5591 from "module_5591" /* 5591 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5592 */;
import TouchableHaptic from "TouchableHaptic" /* 5593 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5586;
export const useHaptics = _mod5589.useHaptics;
export const Patterns = _mod5591.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5586.trigger;
export const stop = _modDef5586.stop;
export const isSupported = _modDef5586.isSupported;
export const triggerPattern = _modDef5586.triggerPattern;
export const getSystemHapticStatus = _modDef5586.getSystemHapticStatus;
export const setEnabled = _modDef5586.setEnabled;
export const isEnabled = _modDef5586.isEnabled;
export const impact = _modDef5586.impact;
export const playAHAP = _modDef5586.playAHAP;
