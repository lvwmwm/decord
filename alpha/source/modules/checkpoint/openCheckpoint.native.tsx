// Module ID: 12777
// Function ID: 12778
// Name: openCheckpoint
// Dependencies: [12778, 5481, 2030, 12779, 5740, 12780, 12781, 5878, 12782, 2126, 2]
// Exports: openCheckpoint

// Module 12777 (openCheckpoint)
import react_nativeDefault from "react-native" /* 2030 */;
import asyncRequire from "asyncRequire" /* 2126 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12778 */;
import _modDef12779 from "module_12779" /* 12779 */;
import CheckpointActionCreators from "CheckpointActionCreators" /* 12780 */;
import useCheckpointGuildsBarEntrypoint from "useCheckpointGuildsBarEntrypoint" /* 12781 */;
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
    const obj3 = { uri: _modDef12779 };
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
    obj7.pushLazy(asyncRequire(12782, tmp2.paths), obj5, tmp3);
    resolved = Promise.resolve(true);
  }
  return resolved;
}
