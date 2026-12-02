// Module ID: 19543
// Function ID: 19544
// Name: triggerIOSHaptic
// Dependencies: [11849, 5317, 2]
// Exports: default

// Module 19543 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5317 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11849 */;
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
