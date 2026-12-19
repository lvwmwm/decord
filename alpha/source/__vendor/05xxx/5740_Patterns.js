// Module ID: 5740
// Function ID: 5741
// Name: Patterns
// Dependencies: [5741, 5742, 5744, 5746, 5747, 5745, 5748]

// Module 5740 (Patterns)
import _modDef5741 from "module_5741" /* 5741 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5742 */;
import _mod5744 from "module_5744" /* 5744 */;
import playHaptic from "playHaptic" /* 5745 */;
import _mod5746 from "module_5746" /* 5746 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5747 */;
import TouchableHaptic from "TouchableHaptic" /* 5748 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5741;
export const useHaptics = _mod5744.useHaptics;
export const Patterns = _mod5746.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5741.trigger;
export const stop = _modDef5741.stop;
export const isSupported = _modDef5741.isSupported;
export const triggerPattern = _modDef5741.triggerPattern;
export const getSystemHapticStatus = _modDef5741.getSystemHapticStatus;
export const setEnabled = _modDef5741.setEnabled;
export const isEnabled = _modDef5741.isEnabled;
export const impact = _modDef5741.impact;
export const playAHAP = _modDef5741.playAHAP;
