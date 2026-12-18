// Module ID: 18975
// Function ID: 18976
// Name: useIsCheckpointOpen
// Dependencies: [12874, 5472, 2]
// Exports: useIsCheckpointOpen

// Module 18975 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5472 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12874 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
