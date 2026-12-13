// Module ID: 18599
// Function ID: 18600
// Name: useIsCheckpointOpen
// Dependencies: [12534, 5364, 2]
// Exports: useIsCheckpointOpen

// Module 18599 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5364 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12534 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
