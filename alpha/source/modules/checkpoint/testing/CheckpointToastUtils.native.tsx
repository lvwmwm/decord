// Module ID: 16050
// Function ID: 16051
// Name: CheckpointToastUtils
// Dependencies: [6022, 6021, 2]
// Exports: showCheckpointTestingToast

// Module 16050 (CheckpointToastUtils)
import ToastUtils from "ToastUtils" /* 6021 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6022 */;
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
