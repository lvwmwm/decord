// Module ID: 12683
// Function ID: 12684
// Name: showNitroLockedToast
// Dependencies: [6513, 5924, 2]
// Exports: default

// Module 12683 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6513 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(5924);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
