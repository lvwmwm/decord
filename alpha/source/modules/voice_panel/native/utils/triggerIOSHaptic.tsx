// Module ID: 20341
// Function ID: 20342
// Name: triggerIOSHaptic
// Dependencies: [11954, 5738, 2]
// Exports: default

// Module 20341 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5738 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11954 */;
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
