// Module ID: 12735
// Function ID: 12736
// Name: showNitroLockedToast
// Dependencies: [6486, 5897, 2]
// Exports: default

// Module 12735 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6486 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(5897);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
