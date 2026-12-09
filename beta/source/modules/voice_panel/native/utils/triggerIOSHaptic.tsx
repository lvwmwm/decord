// Module ID: 19908
// Function ID: 19909
// Name: triggerIOSHaptic
// Dependencies: [11585, 5619, 2]
// Exports: default

// Module 19908 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5619 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11585 */;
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
