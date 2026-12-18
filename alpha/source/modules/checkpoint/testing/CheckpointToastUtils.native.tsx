// Module ID: 16215
// Function ID: 16216
// Name: CheckpointToastUtils
// Dependencies: [6046, 6045, 2]
// Exports: showCheckpointTestingToast

// Module 16215 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 6045 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6046 */;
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
