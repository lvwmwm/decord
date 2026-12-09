// Module ID: 12938
// Function ID: 12939
// Name: showNitroLockedToast
// Dependencies: [6823, 5782, 2]
// Exports: default

// Module 12938 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6823 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(5782);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
