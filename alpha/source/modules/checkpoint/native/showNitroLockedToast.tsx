// Module ID: 13121
// Function ID: 13122
// Name: showNitroLockedToast
// Dependencies: [6636, 6045, 2]
// Exports: default

// Module 13121 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6636 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(6045);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
