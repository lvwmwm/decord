// Module ID: 18750
// Function ID: 18751
// Name: useIsCheckpointOpen
// Dependencies: [12645, 5415, 2]
// Exports: useIsCheckpointOpen

// Module 18750 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12645 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
