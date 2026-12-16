// Module ID: 13023
// Function ID: 13024
// Name: showNitroLockedToast
// Dependencies: [6611, 6021, 2]
// Exports: default

// Module 13023 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6611 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(6021);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
