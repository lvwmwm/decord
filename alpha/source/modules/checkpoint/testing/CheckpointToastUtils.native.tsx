// Module ID: 16092
// Function ID: 16093
// Name: CheckpointToastUtils
// Dependencies: [6037, 6036, 2]
// Exports: showCheckpointTestingToast

// Module 16092 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 6036 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6037 */;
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
