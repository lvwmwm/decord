// Module ID: 15830
// Function ID: 15831
// Name: CheckpointToastUtils
// Dependencies: [5901, 5900, 2]
// Exports: showCheckpointTestingToast

// Module 15830 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 5900 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5901 */;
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
