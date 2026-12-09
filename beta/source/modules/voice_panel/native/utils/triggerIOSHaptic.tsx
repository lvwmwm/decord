// Module ID: 19917
// Function ID: 19918
// Name: triggerIOSHaptic
// Dependencies: [11587, 5621, 2]
// Exports: default

// Module 19917 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5621 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11587 */;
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
