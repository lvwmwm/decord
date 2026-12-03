// Module ID: 20030
// Function ID: 20031
// Name: triggerIOSHaptic
// Dependencies: [11428, 5583, 2]
// Exports: default

// Module 20030 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5583 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11428 */;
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
