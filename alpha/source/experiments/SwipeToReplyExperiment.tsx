// Module ID: 12534
// Function ID: 12535
// Name: SwipeToReplyExperiment
// Dependencies: [12535, 12536, 12537, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12534 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12535 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12536 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12537 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
