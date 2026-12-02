// Module ID: 12024
// Function ID: 12025
// Name: SwipeToReplyExperiment
// Dependencies: [12025, 12026, 12027, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12024 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12025 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12026 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12027 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
