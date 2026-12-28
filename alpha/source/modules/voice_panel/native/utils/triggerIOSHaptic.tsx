// Module ID: 20490
// Function ID: 20491
// Name: triggerIOSHaptic
// Dependencies: [12119, 5836, 2]
// Exports: default

// Module 20490 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5836 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12119 */;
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
