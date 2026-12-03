// Module ID: 19981
// Function ID: 19982
// Name: triggerIOSHaptic
// Dependencies: [11429, 5583, 2]
// Exports: default

// Module 19981 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5583 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11429 */;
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
