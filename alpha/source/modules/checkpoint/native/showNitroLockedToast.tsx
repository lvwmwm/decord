// Module ID: 13091
// Function ID: 13092
// Name: showNitroLockedToast
// Dependencies: [6626, 6036, 2]
// Exports: default

// Module 13091 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6626 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(6036);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
