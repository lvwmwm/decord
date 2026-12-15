// Module ID: 11879
// Function ID: 11880
// Name: SwipeToReplyExperiment
// Dependencies: [11880, 11881, 11882, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11879 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11880 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11881 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11882 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
