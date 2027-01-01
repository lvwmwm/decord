// Module ID: 19292
// Function ID: 19293
// Name: useIsCheckpointOpen
// Dependencies: [13325, 5543, 2]
// Exports: useIsCheckpointOpen

// Module 19292 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 13325 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
