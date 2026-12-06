// Module ID: 19869
// Function ID: 19870
// Name: triggerIOSHaptic
// Dependencies: [11548, 5618, 2]
// Exports: default

// Module 19869 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5618 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11548 */;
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
