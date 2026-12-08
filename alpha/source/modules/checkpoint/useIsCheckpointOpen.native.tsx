// Module ID: 18610
// Function ID: 18611
// Name: useIsCheckpointOpen
// Dependencies: [12542, 5365, 2]
// Exports: useIsCheckpointOpen

// Module 18610 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5365 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12542 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
