// Module ID: 12775
// Function ID: 12776
// Name: openCheckpoint
// Dependencies: [12776, 5481, 2030, 12777, 5740, 12778, 12779, 5878, 12780, 2126, 2]
// Exports: openCheckpoint

// Module 12775 (openCheckpoint)
import react_nativeDefault from "react-native" /* 2030 */;
import asyncRequire from "asyncRequire" /* 2126 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12776 */;
import _modDef12777 from "module_12777" /* 12777 */;
import CheckpointActionCreators from "CheckpointActionCreators" /* 12778 */;
import useCheckpointGuildsBarEntrypoint from "useCheckpointGuildsBarEntrypoint" /* 12779 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
let result = size.fileFinishedImporting("modules/checkpoint/openCheckpoint.native.tsx");

export function openCheckpoint(devtools, FAKE_DATA) {
  let resolved;
  let obj = FAKE_DATA;
  if (FAKE_DATA === undefined) {
    obj = {};
  }
  const obj2 = NavigationRouteUtils;
  const tmp2 = dependencyMap;
  const tmp3 = CHECKPOINT_MODAL_KEY;
  if (obj2.isModalOpen(CHECKPOINT_MODAL_KEY)) {
    resolved = Promise.resolve(false);
  } else {
    const obj3 = { uri: _modDef12777 };
    const preload = react_nativeDefault.preload;
    react_nativeDefault;
    preload(obj3);
    const obj4 = ActionSheetActionCreatorsDefault;
    obj4.hideAllActionSheets();
    const tmpResult = CheckpointActionCreators;
    const checkpointData = tmpResult.fetchCheckpointData(obj);
    const tmpResult2 = useCheckpointGuildsBarEntrypoint;
    const result = tmpResult2.dismissCheckpointIntro(devtools);
    const obj5 = { source: devtools };
    const obj7 = ModalActionCreatorsDefault;
    obj7.pushLazy(asyncRequire(12780, tmp2.paths), obj5, tmp3);
    resolved = Promise.resolve(true);
  }
  return resolved;
}
