// Module ID: 19204
// Function ID: 19205
// Name: useIsCheckpointOpen
// Dependencies: [13193, 5543, 2]
// Exports: useIsCheckpointOpen

// Module 19204 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 13193 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
