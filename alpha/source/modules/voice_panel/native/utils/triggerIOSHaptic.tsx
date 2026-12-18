// Module ID: 20382
// Function ID: 20383
// Name: triggerIOSHaptic
// Dependencies: [11800, 5766, 2]
// Exports: default

// Module 20382 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5766 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11800 */;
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
