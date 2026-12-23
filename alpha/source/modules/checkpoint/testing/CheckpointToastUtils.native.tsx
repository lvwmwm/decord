// Module ID: 16405
// Function ID: 16406
// Name: CheckpointToastUtils
// Dependencies: [6116, 6115, 2]
// Exports: showCheckpointTestingToast

// Module 16405 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 6115 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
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
