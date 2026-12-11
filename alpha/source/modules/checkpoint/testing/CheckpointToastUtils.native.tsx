// Module ID: 15929
// Function ID: 15930
// Name: CheckpointToastUtils
// Dependencies: [5953, 5952, 2]
// Exports: showCheckpointTestingToast

// Module 15929 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 5952 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5953 */;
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
