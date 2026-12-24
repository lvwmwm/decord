// Module ID: 16403
// Function ID: 16404
// Name: CheckpointToastUtils
// Dependencies: [6114, 6113, 2]
// Exports: showCheckpointTestingToast

// Module 16403 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 6113 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6114 */;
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
