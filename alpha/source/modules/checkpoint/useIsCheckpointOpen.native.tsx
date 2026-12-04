// Module ID: 18785
// Function ID: 18786
// Name: useIsCheckpointOpen
// Dependencies: [12435, 5394, 2]
// Exports: useIsCheckpointOpen

// Module 18785 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12435 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
