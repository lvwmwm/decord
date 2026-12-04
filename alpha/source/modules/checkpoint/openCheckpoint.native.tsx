// Module ID: 12434
// Function ID: 12435
// Name: openCheckpoint
// Dependencies: [12435, 5394, 2028, 12436, 5645, 12437, 12438, 5783, 12439, 2124, 2]
// Exports: openCheckpoint

// Module 12434 (openCheckpoint)
import react_nativeDefault from "react-native" /* 2028 */;
import asyncRequire from "asyncRequire" /* 2124 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12435 */;
import _modDef12436 from "module_12436" /* 12436 */;
import CheckpointActionCreators from "CheckpointActionCreators" /* 12437 */;
import useCheckpointGuildsBarEntrypoint from "useCheckpointGuildsBarEntrypoint" /* 12438 */;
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
    const obj3 = { uri: _modDef12436 };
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
    obj7.pushLazy(asyncRequire(12439, tmp2.paths), obj5, tmp3);
    resolved = Promise.resolve(true);
  }
  return resolved;
}
