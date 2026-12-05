// Module ID: 11682
// Function ID: 11683
// Name: SwipeToReplyExperiment
// Dependencies: [11683, 11684, 11685, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11682 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11683 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11684 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11685 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
