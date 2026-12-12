// Module ID: 18743
// Function ID: 18744
// Name: useIsCheckpointOpen
// Dependencies: [12643, 5415, 2]
// Exports: useIsCheckpointOpen

// Module 18743 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12643 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
