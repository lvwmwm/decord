// Module ID: 13356
// Function ID: 13357
// Name: showNitroLockedToast
// Dependencies: [6704, 6113, 2]
// Exports: default

// Module 13356 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6704 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(6113);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
