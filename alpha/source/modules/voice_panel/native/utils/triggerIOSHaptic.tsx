// Module ID: 20099
// Function ID: 20100
// Name: triggerIOSHaptic
// Dependencies: [11495, 5647, 2]
// Exports: default

// Module 20099 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5647 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11495 */;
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
