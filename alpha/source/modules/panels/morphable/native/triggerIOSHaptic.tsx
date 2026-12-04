// Module ID: 20050
// Function ID: 20051
// Name: triggerIOSHaptic
// Dependencies: [11496, 5647, 2]
// Exports: default

// Module 20050 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5647 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11496 */;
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
