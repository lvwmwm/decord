// Module ID: 11773
// Function ID: 11774
// Name: SwipeToReplyExperiment
// Dependencies: [11774, 11775, 11776, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11773 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11774 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11775 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11776 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
