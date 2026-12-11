// Module ID: 11851
// Function ID: 11852
// Name: SwipeToReplyExperiment
// Dependencies: [11852, 11853, 11854, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11851 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11852 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11853 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11854 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
