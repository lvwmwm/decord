// Module ID: 13366
// Function ID: 13367
// Name: showNitroLockedToast
// Dependencies: [6706, 6115, 2]
// Exports: default

// Module 13366 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6706 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(6115);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
