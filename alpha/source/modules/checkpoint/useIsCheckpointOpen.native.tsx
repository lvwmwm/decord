// Module ID: 18897
// Function ID: 18898
// Name: useIsCheckpointOpen
// Dependencies: [12844, 5487, 2]
// Exports: useIsCheckpointOpen

// Module 18897 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5487 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12844 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
