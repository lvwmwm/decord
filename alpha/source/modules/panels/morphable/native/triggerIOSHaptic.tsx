// Module ID: 20023
// Function ID: 20024
// Name: triggerIOSHaptic
// Dependencies: [11672, 5673, 2]
// Exports: default

// Module 20023 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5673 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11672 */;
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
