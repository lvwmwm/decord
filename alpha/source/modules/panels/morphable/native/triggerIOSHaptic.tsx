// Module ID: 19820
// Function ID: 19821
// Name: triggerIOSHaptic
// Dependencies: [11549, 5618, 2]
// Exports: default

// Module 19820 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5618 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11549 */;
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
