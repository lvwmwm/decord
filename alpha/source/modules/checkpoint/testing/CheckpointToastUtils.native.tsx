// Module ID: 15911
// Function ID: 15912
// Name: CheckpointToastUtils
// Dependencies: [5950, 5949, 2]
// Exports: showCheckpointTestingToast

// Module 15911 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 5949 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5950 */;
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
