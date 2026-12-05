// Module ID: 20100
// Function ID: 20101
// Name: triggerIOSHaptic
// Dependencies: [11496, 5647, 2]
// Exports: default

// Module 20100 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5647 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11496 */;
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
