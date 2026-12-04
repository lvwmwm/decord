// Module ID: 11681
// Function ID: 11682
// Name: SwipeToReplyExperiment
// Dependencies: [11682, 11683, 11684, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11681 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11682 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11683 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11684 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
