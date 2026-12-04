// Module ID: 12682
// Function ID: 12683
// Name: showNitroLockedToast
// Dependencies: [6512, 5924, 2]
// Exports: default

// Module 12682 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6512 */;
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
