// Module ID: 20466
// Function ID: 20467
// Name: triggerIOSHaptic
// Dependencies: [12111, 5834, 2]
// Exports: default

// Module 20466 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5834 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12111 */;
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
