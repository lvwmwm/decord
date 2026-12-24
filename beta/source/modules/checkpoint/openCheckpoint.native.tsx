// Module ID: 13108
// Function ID: 13109
// Name: openCheckpoint
// Dependencies: [13109, 5541, 2032, 13110, 5832, 13111, 13112, 5971, 13113, 2128, 2]
// Exports: openCheckpoint

// Module 13108 (openCheckpoint)
import react_nativeDefault from "react-native" /* 2032 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5541 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 13109 */;
import _modDef13110 from "module_13110" /* 13110 */;
import CheckpointActionCreators from "CheckpointActionCreators" /* 13111 */;
import useCheckpointGuildsBarEntrypoint from "useCheckpointGuildsBarEntrypoint" /* 13112 */;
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
    const obj3 = { uri: _modDef13110 };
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
    obj7.pushLazy(asyncRequire(13113, tmp2.paths), obj5, tmp3);
    resolved = Promise.resolve(true);
  }
  return resolved;
}
