// Module ID: 15116
// Function ID: 15117
// Name: CheckpointToastUtils
// Dependencies: [5783, 5782, 2]
// Exports: showCheckpointTestingToast

// Module 15116 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 5782 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5783 */;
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
