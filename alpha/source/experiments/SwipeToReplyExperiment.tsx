// Module ID: 12523
// Function ID: 12524
// Name: SwipeToReplyExperiment
// Dependencies: [12524, 12525, 12526, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12523 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12524 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12525 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12526 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
