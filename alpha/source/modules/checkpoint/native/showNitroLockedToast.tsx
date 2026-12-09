// Module ID: 12815
// Function ID: 12816
// Name: showNitroLockedToast
// Dependencies: [6504, 5915, 2]
// Exports: default

// Module 12815 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6504 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(5915);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
