// Module ID: 18787
// Function ID: 18788
// Name: useIsCheckpointOpen
// Dependencies: [12436, 5394, 2]
// Exports: useIsCheckpointOpen

// Module 18787 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12436 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
