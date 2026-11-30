// Module ID: 18169
// Function ID: 18170
// Name: useIsCheckpointOpen
// Dependencies: [12635, 5220, 2]
// Exports: useIsCheckpointOpen

// Module 18169 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5220 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12635 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
