// Module ID: 20072
// Function ID: 20073
// Name: triggerIOSHaptic
// Dependencies: [11671, 5673, 2]
// Exports: default

// Module 20072 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5673 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11671 */;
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
