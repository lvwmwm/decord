// Module ID: 18226
// Function ID: 18227
// Name: useIsCheckpointOpen
// Dependencies: [12693, 5277, 2]
// Exports: useIsCheckpointOpen

// Module 18226 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5277 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12693 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
