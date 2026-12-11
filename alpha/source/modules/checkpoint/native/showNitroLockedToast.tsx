// Module ID: 12858
// Function ID: 12859
// Name: showNitroLockedToast
// Dependencies: [6538, 5949, 2]
// Exports: default

// Module 12858 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6538 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(5949);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
