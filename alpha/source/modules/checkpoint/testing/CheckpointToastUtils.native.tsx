// Module ID: 16573
// Function ID: 16574
// Name: CheckpointToastUtils
// Dependencies: [6117, 6116, 2]
// Exports: showCheckpointTestingToast

// Module 16573 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 6116 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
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
