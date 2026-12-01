// Module ID: 15059
// Function ID: 15060
// Name: CheckpointToastUtils
// Dependencies: [5726, 5725, 2]
// Exports: showCheckpointTestingToast

// Module 15059 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 5725 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5726 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/checkpoint/testing/CheckpointToastUtils.native.tsx");

export function showCheckpointTestingToast(intl, success) {
  if ("success" === success) {
    const obj3 = { text: intl };
    const obj2 = ToastActionCreatorsDefault;
    obj2.open("CHECKPOINT_QA", obj3);
  } else {
    const obj = ToastUtils;
    obj.presentError(intl);
  }
}
