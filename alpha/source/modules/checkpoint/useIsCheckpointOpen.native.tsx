// Module ID: 19035
// Function ID: 19036
// Name: useIsCheckpointOpen
// Dependencies: [12947, 5444, 2]
// Exports: useIsCheckpointOpen

// Module 19035 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5444 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12947 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
