// Module ID: 18719
// Function ID: 18720
// Name: useIsCheckpointOpen
// Dependencies: [12368, 5330, 2]
// Exports: useIsCheckpointOpen

// Module 18719 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5330 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12368 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
