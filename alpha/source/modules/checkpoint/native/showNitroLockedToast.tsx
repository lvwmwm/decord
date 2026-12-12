// Module ID: 12890
// Function ID: 12891
// Name: showNitroLockedToast
// Dependencies: [6541, 5952, 2]
// Exports: default

// Module 12890 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6541 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(5952);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
