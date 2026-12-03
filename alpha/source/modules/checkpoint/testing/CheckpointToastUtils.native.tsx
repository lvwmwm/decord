// Module ID: 15632
// Function ID: 15633
// Name: CheckpointToastUtils
// Dependencies: [5861, 5860, 2]
// Exports: showCheckpointTestingToast

// Module 15632 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 5860 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5861 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/checkpoint/testing/CheckpointToastUtils.native.tsx");

export function showCheckpointTestingToast(text, failure) {
  if ("success" === failure) {
    const obj3 = { text };
    const obj2 = ToastActionCreatorsDefault;
    obj2.open("CHECKPOINT_QA", obj3);
  } else {
    const obj = ToastUtils;
    obj.presentError(text);
  }
}
