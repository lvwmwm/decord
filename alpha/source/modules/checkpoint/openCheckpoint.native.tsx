// Module ID: 12435
// Function ID: 12436
// Name: openCheckpoint
// Dependencies: [12436, 5394, 2028, 12437, 5645, 12438, 12439, 5783, 12440, 2124, 2]
// Exports: openCheckpoint

// Module 12435 (openCheckpoint)
import react_nativeDefault from "react-native" /* 2028 */;
import asyncRequire from "asyncRequire" /* 2124 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12436 */;
import _modDef12437 from "module_12437" /* 12437 */;
import CheckpointActionCreators from "CheckpointActionCreators" /* 12438 */;
import useCheckpointGuildsBarEntrypoint from "useCheckpointGuildsBarEntrypoint" /* 12439 */;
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
    const obj3 = { uri: _modDef12437 };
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
    obj7.pushLazy(asyncRequire(12440, tmp2.paths), obj5, tmp3);
    resolved = Promise.resolve(true);
  }
  return resolved;
}
