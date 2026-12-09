// Module ID: 5638
// Function ID: 5639
// Name: Patterns
// Dependencies: [5639, 5640, 5642, 5644, 5645, 5643, 5646]

// Module 5638 (Patterns)
import _modDef5639 from "module_5639" /* 5639 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5640 */;
import _mod5642 from "module_5642" /* 5642 */;
import playHaptic from "playHaptic" /* 5643 */;
import _mod5644 from "module_5644" /* 5644 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5645 */;
import TouchableHaptic from "TouchableHaptic" /* 5646 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5639;
export const useHaptics = _mod5642.useHaptics;
export const Patterns = _mod5644.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5639.trigger;
export const stop = _modDef5639.stop;
export const isSupported = _modDef5639.isSupported;
export const triggerPattern = _modDef5639.triggerPattern;
export const getSystemHapticStatus = _modDef5639.getSystemHapticStatus;
export const setEnabled = _modDef5639.setEnabled;
export const isEnabled = _modDef5639.isEnabled;
export const impact = _modDef5639.impact;
export const playAHAP = _modDef5639.playAHAP;
