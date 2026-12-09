// Module ID: 19945
// Function ID: 19946
// Name: triggerIOSHaptic
// Dependencies: [11622, 5636, 2]
// Exports: default

// Module 19945 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5636 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11622 */;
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
