// Module ID: 20250
// Function ID: 20251
// Name: triggerIOSHaptic
// Dependencies: [11780, 5757, 2]
// Exports: default

// Module 20250 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5757 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11780 */;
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
