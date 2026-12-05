// Module ID: 15702
// Function ID: 15703
// Name: CheckpointToastUtils
// Dependencies: [5925, 5924, 2]
// Exports: showCheckpointTestingToast

// Module 15702 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 5924 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5925 */;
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
