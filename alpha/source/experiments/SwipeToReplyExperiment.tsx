// Module ID: 11877
// Function ID: 11878
// Name: SwipeToReplyExperiment
// Dependencies: [11878, 11879, 11880, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11877 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11878 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11879 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11880 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
