// Module ID: 20041
// Function ID: 20042
// Name: triggerIOSHaptic
// Dependencies: [11659, 5670, 2]
// Exports: default

// Module 20041 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5670 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11659 */;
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
