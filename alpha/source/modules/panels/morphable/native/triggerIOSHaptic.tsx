// Module ID: 20290
// Function ID: 20291
// Name: triggerIOSHaptic
// Dependencies: [11955, 5738, 2]
// Exports: default

// Module 20290 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5738 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11955 */;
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
