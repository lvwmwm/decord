// Module ID: 12487
// Function ID: 12488
// Name: openCheckpoint
// Dependencies: [12488, 5362, 2028, 12489, 5616, 12490, 12491, 5754, 12492, 2124, 2]
// Exports: openCheckpoint

// Module 12487 (openCheckpoint)
import react_nativeDefault from "react-native" /* 2028 */;
import asyncRequire from "asyncRequire" /* 2124 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12488 */;
import _modDef12489 from "module_12489" /* 12489 */;
import CheckpointActionCreators from "CheckpointActionCreators" /* 12490 */;
import useCheckpointGuildsBarEntrypoint from "useCheckpointGuildsBarEntrypoint" /* 12491 */;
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
    const obj3 = { uri: _modDef12489 };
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
    obj7.pushLazy(asyncRequire(12492, tmp2.paths), obj5, tmp3);
    resolved = Promise.resolve(true);
  }
  return resolved;
}
