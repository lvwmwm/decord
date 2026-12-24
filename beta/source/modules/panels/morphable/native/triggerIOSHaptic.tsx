// Module ID: 20417
// Function ID: 20418
// Name: triggerIOSHaptic
// Dependencies: [12112, 5834, 2]
// Exports: default

// Module 20417 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5834 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 12112 */;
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
