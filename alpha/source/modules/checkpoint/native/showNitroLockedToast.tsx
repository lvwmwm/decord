// Module ID: 12879
// Function ID: 12880
// Name: showNitroLockedToast
// Dependencies: [6766, 5725, 2]
// Exports: default

// Module 12879 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6766 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(5725);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
