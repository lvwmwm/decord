// Module ID: 20435
// Function ID: 20436
// Name: triggerIOSHaptic
// Dependencies: [12118, 5836, 2]
// Exports: default

// Module 20435 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5836 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 12118 */;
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
