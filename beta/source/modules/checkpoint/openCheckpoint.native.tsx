// Module ID: 12691
// Function ID: 12692
// Name: openCheckpoint
// Dependencies: [12692, 5277, 2025, 12693, 5315, 12694, 12695, 6188, 12696, 2121, 2]
// Exports: openCheckpoint

// Module 12691 (openCheckpoint)
import react_nativeDefault from "react-native" /* 2025 */;
import asyncRequire from "asyncRequire" /* 2121 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5277 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12692 */;
import _modDef12693 from "module_12693" /* 12693 */;
import CheckpointActionCreators from "CheckpointActionCreators" /* 12694 */;
import useCheckpointGuildsBarEntrypoint from "useCheckpointGuildsBarEntrypoint" /* 12695 */;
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
    const obj3 = { uri: _modDef12693 };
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
    obj7.pushLazy(asyncRequire(12696, tmp2.paths), obj5, tmp3);
    resolved = Promise.resolve(true);
  }
  return resolved;
}
