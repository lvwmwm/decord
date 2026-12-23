// Module ID: 19158
// Function ID: 19159
// Name: useIsCheckpointOpen
// Dependencies: [13109, 5541, 2]
// Exports: useIsCheckpointOpen

// Module 19158 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5541 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 13109 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
