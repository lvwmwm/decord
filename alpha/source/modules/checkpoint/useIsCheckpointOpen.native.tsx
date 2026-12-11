// Module ID: 18703
// Function ID: 18704
// Name: useIsCheckpointOpen
// Dependencies: [12628, 5417, 2]
// Exports: useIsCheckpointOpen

// Module 18703 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5417 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12628 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
