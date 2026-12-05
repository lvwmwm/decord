// Module ID: 5620
// Function ID: 5621
// Name: Patterns
// Dependencies: [5621, 5622, 5624, 5626, 5627, 5625, 5628]

// Module 5620 (Patterns)
import _modDef5621 from "module_5621" /* 5621 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5622 */;
import _mod5624 from "module_5624" /* 5624 */;
import playHaptic from "playHaptic" /* 5625 */;
import _mod5626 from "module_5626" /* 5626 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5627 */;
import TouchableHaptic from "TouchableHaptic" /* 5628 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5621;
export const useHaptics = _mod5624.useHaptics;
export const Patterns = _mod5626.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5621.trigger;
export const stop = _modDef5621.stop;
export const isSupported = _modDef5621.isSupported;
export const triggerPattern = _modDef5621.triggerPattern;
export const getSystemHapticStatus = _modDef5621.getSystemHapticStatus;
export const setEnabled = _modDef5621.setEnabled;
export const isEnabled = _modDef5621.isEnabled;
export const impact = _modDef5621.impact;
export const playAHAP = _modDef5621.playAHAP;
