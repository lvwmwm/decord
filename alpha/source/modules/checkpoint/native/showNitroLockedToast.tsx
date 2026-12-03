// Module ID: 12615
// Function ID: 12616
// Name: showNitroLockedToast
// Dependencies: [6448, 5860, 2]
// Exports: default

// Module 12615 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6448 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(5860);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
