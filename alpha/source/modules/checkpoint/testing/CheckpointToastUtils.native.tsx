// Module ID: 15829
// Function ID: 15830
// Name: CheckpointToastUtils
// Dependencies: [5899, 5898, 2]
// Exports: showCheckpointTestingToast

// Module 15829 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 5898 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5899 */;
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
