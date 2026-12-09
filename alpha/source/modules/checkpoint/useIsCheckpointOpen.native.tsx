// Module ID: 18636
// Function ID: 18637
// Name: useIsCheckpointOpen
// Dependencies: [12568, 5379, 2]
// Exports: useIsCheckpointOpen

// Module 18636 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5379 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12568 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
