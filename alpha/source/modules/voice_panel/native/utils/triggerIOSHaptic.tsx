// Module ID: 20469
// Function ID: 20470
// Name: triggerIOSHaptic
// Dependencies: [12113, 5836, 2]
// Exports: default

// Module 20469 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5836 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12113 */;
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
