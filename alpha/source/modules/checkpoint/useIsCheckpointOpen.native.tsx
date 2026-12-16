// Module ID: 18851
// Function ID: 18852
// Name: useIsCheckpointOpen
// Dependencies: [12776, 5481, 2]
// Exports: useIsCheckpointOpen

// Module 18851 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12776 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
