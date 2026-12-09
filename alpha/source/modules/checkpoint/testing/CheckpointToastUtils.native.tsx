// Module ID: 15869
// Function ID: 15870
// Name: CheckpointToastUtils
// Dependencies: [5916, 5915, 2]
// Exports: showCheckpointTestingToast

// Module 15869 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 5915 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5916 */;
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
