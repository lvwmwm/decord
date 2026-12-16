// Module ID: 20265
// Function ID: 20266
// Name: triggerIOSHaptic
// Dependencies: [11767, 5742, 2]
// Exports: default

// Module 20265 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5742 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11767 */;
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
