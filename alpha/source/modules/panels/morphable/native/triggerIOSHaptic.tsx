// Module ID: 20298
// Function ID: 20299
// Name: triggerIOSHaptic
// Dependencies: [11998, 5738, 2]
// Exports: default

// Module 20298 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5738 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11998 */;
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
