// Module ID: 5649
// Function ID: 5650
// Name: Patterns
// Dependencies: [5650, 5651, 5653, 5655, 5656, 5654, 5657]

// Module 5649 (Patterns)
import _modDef5650 from "module_5650" /* 5650 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5651 */;
import _mod5653 from "module_5653" /* 5653 */;
import playHaptic from "playHaptic" /* 5654 */;
import _mod5655 from "module_5655" /* 5655 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5656 */;
import TouchableHaptic from "TouchableHaptic" /* 5657 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5650;
export const useHaptics = _mod5653.useHaptics;
export const Patterns = _mod5655.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5650.trigger;
export const stop = _modDef5650.stop;
export const isSupported = _modDef5650.isSupported;
export const triggerPattern = _modDef5650.triggerPattern;
export const getSystemHapticStatus = _modDef5650.getSystemHapticStatus;
export const setEnabled = _modDef5650.setEnabled;
export const isEnabled = _modDef5650.isEnabled;
export const impact = _modDef5650.impact;
export const playAHAP = _modDef5650.playAHAP;
