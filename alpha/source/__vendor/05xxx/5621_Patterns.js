// Module ID: 5621
// Function ID: 5622
// Name: Patterns
// Dependencies: [5622, 5623, 5625, 5627, 5628, 5626, 5629]

// Module 5621 (Patterns)
import _modDef5622 from "module_5622" /* 5622 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5623 */;
import _mod5625 from "module_5625" /* 5625 */;
import playHaptic from "playHaptic" /* 5626 */;
import _mod5627 from "module_5627" /* 5627 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5628 */;
import TouchableHaptic from "TouchableHaptic" /* 5629 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5622;
export const useHaptics = _mod5625.useHaptics;
export const Patterns = _mod5627.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5622.trigger;
export const stop = _modDef5622.stop;
export const isSupported = _modDef5622.isSupported;
export const triggerPattern = _modDef5622.triggerPattern;
export const getSystemHapticStatus = _modDef5622.getSystemHapticStatus;
export const setEnabled = _modDef5622.setEnabled;
export const isEnabled = _modDef5622.isEnabled;
export const impact = _modDef5622.impact;
export const playAHAP = _modDef5622.playAHAP;
