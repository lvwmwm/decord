// Module ID: 18751
// Function ID: 18752
// Name: useIsCheckpointOpen
// Dependencies: [12646, 5415, 2]
// Exports: useIsCheckpointOpen

// Module 18751 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12646 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
