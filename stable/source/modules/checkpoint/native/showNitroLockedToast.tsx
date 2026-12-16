// Module ID: 12781
// Function ID: 12782
// Name: showNitroLockedToast
// Dependencies: [6489, 5900, 2]
// Exports: default

// Module 12781 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6489 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(5900);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
