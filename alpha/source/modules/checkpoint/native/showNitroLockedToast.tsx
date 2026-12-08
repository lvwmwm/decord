// Module ID: 12789
// Function ID: 12790
// Name: showNitroLockedToast
// Dependencies: [6490, 5901, 2]
// Exports: default

// Module 12789 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6490 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(5901);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
