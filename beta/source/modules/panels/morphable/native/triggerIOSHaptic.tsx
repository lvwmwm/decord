// Module ID: 19489
// Function ID: 19490
// Name: triggerIOSHaptic
// Dependencies: [11850, 5317, 2]
// Exports: default

// Module 19489 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5317 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11850 */;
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
