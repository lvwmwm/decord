// Module ID: 12406
// Function ID: 12407
// Name: SwipeToReplyExperiment
// Dependencies: [12407, 12408, 12409, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12406 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12407 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12408 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12409 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
