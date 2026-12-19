// Module ID: 16272
// Function ID: 16273
// Name: CheckpointToastUtils
// Dependencies: [6018, 6017, 2]
// Exports: showCheckpointTestingToast

// Module 16272 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 6017 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6018 */;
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
