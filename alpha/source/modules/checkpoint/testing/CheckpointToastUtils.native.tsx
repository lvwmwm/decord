// Module ID: 15842
// Function ID: 15843
// Name: CheckpointToastUtils
// Dependencies: [5902, 5901, 2]
// Exports: showCheckpointTestingToast

// Module 15842 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 5901 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5902 */;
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
