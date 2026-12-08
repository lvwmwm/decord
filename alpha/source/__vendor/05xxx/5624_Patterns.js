// Module ID: 5624
// Function ID: 5625
// Name: Patterns
// Dependencies: [5625, 5626, 5628, 5630, 5631, 5629, 5632]

// Module 5624 (Patterns)
import _modDef5625 from "module_5625" /* 5625 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5626 */;
import _mod5628 from "module_5628" /* 5628 */;
import playHaptic from "playHaptic" /* 5629 */;
import _mod5630 from "module_5630" /* 5630 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5631 */;
import TouchableHaptic from "TouchableHaptic" /* 5632 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5625;
export const useHaptics = _mod5628.useHaptics;
export const Patterns = _mod5630.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5625.trigger;
export const stop = _modDef5625.stop;
export const isSupported = _modDef5625.isSupported;
export const triggerPattern = _modDef5625.triggerPattern;
export const getSystemHapticStatus = _modDef5625.getSystemHapticStatus;
export const setEnabled = _modDef5625.setEnabled;
export const isEnabled = _modDef5625.isEnabled;
export const impact = _modDef5625.impact;
export const playAHAP = _modDef5625.playAHAP;
