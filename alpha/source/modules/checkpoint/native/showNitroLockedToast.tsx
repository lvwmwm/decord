// Module ID: 13458
// Function ID: 13459
// Name: showNitroLockedToast
// Dependencies: [6707, 6116, 2]
// Exports: default

// Module 13458 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6707 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(6116);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
