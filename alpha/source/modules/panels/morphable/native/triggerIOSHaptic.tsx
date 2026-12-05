// Module ID: 20051
// Function ID: 20052
// Name: triggerIOSHaptic
// Dependencies: [11497, 5647, 2]
// Exports: default

// Module 20051 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5647 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11497 */;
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
