// Module ID: 11864
// Function ID: 11865
// Name: SwipeToReplyExperiment
// Dependencies: [11865, 11866, 11867, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11864 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11865 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11866 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11867 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
