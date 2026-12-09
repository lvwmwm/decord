// Module ID: 11813
// Function ID: 11814
// Name: SwipeToReplyExperiment
// Dependencies: [11814, 11815, 11816, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11813 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11814 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11815 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11816 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
