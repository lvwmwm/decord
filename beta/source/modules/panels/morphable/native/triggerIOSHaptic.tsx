// Module ID: 19859
// Function ID: 19860
// Name: triggerIOSHaptic
// Dependencies: [11586, 5619, 2]
// Exports: default

// Module 19859 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5619 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11586 */;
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
