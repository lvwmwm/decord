// Module ID: 12567
// Function ID: 12568
// Name: openCheckpoint
// Dependencies: [12568, 5379, 2029, 12569, 5634, 12570, 12571, 5772, 12572, 2125, 2]
// Exports: openCheckpoint

// Module 12567 (openCheckpoint)
import react_nativeDefault from "react-native" /* 2029 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5379 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12568 */;
import _modDef12569 from "module_12569" /* 12569 */;
import CheckpointActionCreators from "CheckpointActionCreators" /* 12570 */;
import useCheckpointGuildsBarEntrypoint from "useCheckpointGuildsBarEntrypoint" /* 12571 */;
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
    const obj3 = { uri: _modDef12569 };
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
    obj7.pushLazy(asyncRequire(12572, tmp2.paths), obj5, tmp3);
    resolved = Promise.resolve(true);
  }
  return resolved;
}
