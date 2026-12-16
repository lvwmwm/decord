// Module ID: 11955
// Function ID: 11956
// Name: SwipeToReplyExperiment
// Dependencies: [11956, 11957, 11958, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11955 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11956 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11957 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11958 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
