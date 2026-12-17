// Module ID: 5759
// Function ID: 5760
// Name: Patterns
// Dependencies: [5760, 5761, 5763, 5765, 5766, 5764, 5767]

// Module 5759 (Patterns)
import _modDef5760 from "module_5760" /* 5760 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5761 */;
import _mod5763 from "module_5763" /* 5763 */;
import playHaptic from "playHaptic" /* 5764 */;
import _mod5765 from "module_5765" /* 5765 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5766 */;
import TouchableHaptic from "TouchableHaptic" /* 5767 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5760;
export const useHaptics = _mod5763.useHaptics;
export const Patterns = _mod5765.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5760.trigger;
export const stop = _modDef5760.stop;
export const isSupported = _modDef5760.isSupported;
export const triggerPattern = _modDef5760.triggerPattern;
export const getSystemHapticStatus = _modDef5760.getSystemHapticStatus;
export const setEnabled = _modDef5760.setEnabled;
export const isEnabled = _modDef5760.isEnabled;
export const impact = _modDef5760.impact;
export const playAHAP = _modDef5760.playAHAP;
