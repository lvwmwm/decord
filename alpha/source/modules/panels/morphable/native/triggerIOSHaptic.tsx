// Module ID: 20221
// Function ID: 20222
// Name: triggerIOSHaptic
// Dependencies: [11770, 5742, 2]
// Exports: default

// Module 20221 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5742 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11770 */;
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
