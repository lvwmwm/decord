// Module ID: 20333
// Function ID: 20334
// Name: triggerIOSHaptic
// Dependencies: [11801, 5766, 2]
// Exports: default

// Module 20333 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5766 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11801 */;
import size from "module_2" /* 2 */;

const IS_IOS = MorphablePanelConstants.IS_IOS;
let result = size.fileFinishedImporting("modules/panels/morphable/native/triggerIOSHaptic.tsx");

export default function triggerIOSHaptic() {
  const tmp = IS_IOS;
  if (tmp) {
    const obj = HapticUtils;
    const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
  }
};
