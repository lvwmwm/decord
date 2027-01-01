// Module ID: 20551
// Function ID: 20552
// Name: triggerIOSHaptic
// Dependencies: [12262, 5837, 2]
// Exports: default

// Module 20551 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5837 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12262 */;
import size from "module_2" /* 2 */;

const IS_IOS = VoicePanelConstants.IS_IOS;
let result = size.fileFinishedImporting("modules/voice_panel/native/utils/triggerIOSHaptic.tsx");

export default function triggerIOSHaptic() {
  const tmp = IS_IOS;
  if (tmp) {
    const obj = HapticUtils;
    const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
  }
};
