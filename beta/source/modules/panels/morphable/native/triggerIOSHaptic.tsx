// Module ID: 19432
// Function ID: 19433
// Name: triggerIOSHaptic
// Dependencies: [11793, 5260, 2]
// Exports: default

// Module 19432 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5260 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11793 */;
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
