// Module ID: 12308
// Function ID: 12309
// Name: SwipeToReplyExperiment
// Dependencies: [12309, 12310, 12311, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12308 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12309 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12310 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12311 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
