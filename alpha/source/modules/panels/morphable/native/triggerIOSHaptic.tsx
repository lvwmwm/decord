// Module ID: 20503
// Function ID: 20504
// Name: triggerIOSHaptic
// Dependencies: [12263, 5837, 2]
// Exports: default

// Module 20503 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5837 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 12263 */;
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
