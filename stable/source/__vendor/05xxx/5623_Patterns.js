// Module ID: 5623
// Function ID: 5624
// Name: Patterns
// Dependencies: [5624, 5625, 5627, 5629, 5630, 5628, 5631]

// Module 5623 (Patterns)
import _modDef5624 from "module_5624" /* 5624 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5625 */;
import _mod5627 from "module_5627" /* 5627 */;
import playHaptic from "playHaptic" /* 5628 */;
import _mod5629 from "module_5629" /* 5629 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5630 */;
import TouchableHaptic from "TouchableHaptic" /* 5631 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5624;
export const useHaptics = _mod5627.useHaptics;
export const Patterns = _mod5629.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5624.trigger;
export const stop = _modDef5624.stop;
export const isSupported = _modDef5624.isSupported;
export const triggerPattern = _modDef5624.triggerPattern;
export const getSystemHapticStatus = _modDef5624.getSystemHapticStatus;
export const setEnabled = _modDef5624.setEnabled;
export const isEnabled = _modDef5624.isEnabled;
export const impact = _modDef5624.impact;
export const playAHAP = _modDef5624.playAHAP;
