// Module ID: 12779
// Function ID: 12780
// Name: showNitroLockedToast
// Dependencies: [6487, 5898, 2]
// Exports: default

// Module 12779 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6487 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(5898);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
