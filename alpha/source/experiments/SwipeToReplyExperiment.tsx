// Module ID: 12141
// Function ID: 12142
// Name: SwipeToReplyExperiment
// Dependencies: [12142, 12143, 12144, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12141 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12142 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12143 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12144 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
