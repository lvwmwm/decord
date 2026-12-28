// Module ID: 12310
// Function ID: 12311
// Name: SwipeToReplyExperiment
// Dependencies: [12311, 12312, 12313, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12310 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12311 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12312 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12313 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
