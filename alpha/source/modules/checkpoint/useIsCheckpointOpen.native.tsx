// Module ID: 18856
// Function ID: 18857
// Name: useIsCheckpointOpen
// Dependencies: [12778, 5481, 2]
// Exports: useIsCheckpointOpen

// Module 18856 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12778 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
