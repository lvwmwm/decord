// Module ID: 13239
// Function ID: 13240
// Name: showNitroLockedToast
// Dependencies: [6608, 6017, 2]
// Exports: default

// Module 13239 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6608 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(6017);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
