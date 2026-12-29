// Module ID: 12388
// Function ID: 12389
// Name: SwipeToReplyExperiment
// Dependencies: [12389, 12390, 12391, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12388 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12389 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12390 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12391 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
