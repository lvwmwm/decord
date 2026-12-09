// Module ID: 19868
// Function ID: 19869
// Name: triggerIOSHaptic
// Dependencies: [11588, 5621, 2]
// Exports: default

// Module 19868 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5621 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11588 */;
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
