// Module ID: 19278
// Function ID: 19279
// Name: useIsCheckpointOpen
// Dependencies: [13314, 5543, 2]
// Exports: useIsCheckpointOpen

// Module 19278 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 13314 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
