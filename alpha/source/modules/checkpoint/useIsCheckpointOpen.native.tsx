// Module ID: 18555
// Function ID: 18556
// Name: useIsCheckpointOpen
// Dependencies: [12488, 5362, 2]
// Exports: useIsCheckpointOpen

// Module 18555 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12488 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
