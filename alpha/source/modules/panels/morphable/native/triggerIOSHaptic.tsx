// Module ID: 19992
// Function ID: 19993
// Name: triggerIOSHaptic
// Dependencies: [11660, 5670, 2]
// Exports: default

// Module 19992 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5670 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11660 */;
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
