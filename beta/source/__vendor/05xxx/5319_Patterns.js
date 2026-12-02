// Module ID: 5319
// Function ID: 5320
// Name: Patterns
// Dependencies: [5320, 5321, 5323, 5325, 5326, 5324, 5327]

// Module 5319 (Patterns)
import _modDef5320 from "module_5320" /* 5320 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5321 */;
import _mod5323 from "module_5323" /* 5323 */;
import playHaptic from "playHaptic" /* 5324 */;
import _mod5325 from "module_5325" /* 5325 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5326 */;
import TouchableHaptic from "TouchableHaptic" /* 5327 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5320;
export const useHaptics = _mod5323.useHaptics;
export const Patterns = _mod5325.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5320.trigger;
export const stop = _modDef5320.stop;
export const isSupported = _modDef5320.isSupported;
export const triggerPattern = _modDef5320.triggerPattern;
export const getSystemHapticStatus = _modDef5320.getSystemHapticStatus;
export const setEnabled = _modDef5320.setEnabled;
export const isEnabled = _modDef5320.isEnabled;
export const impact = _modDef5320.impact;
export const playAHAP = _modDef5320.playAHAP;
