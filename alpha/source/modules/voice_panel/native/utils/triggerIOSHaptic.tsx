// Module ID: 19994
// Function ID: 19995
// Name: triggerIOSHaptic
// Dependencies: [11621, 5636, 2]
// Exports: default

// Module 19994 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5636 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11621 */;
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
