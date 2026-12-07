// Module ID: 11771
// Function ID: 11772
// Name: SwipeToReplyExperiment
// Dependencies: [11772, 11773, 11774, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11771 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11772 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11773 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11774 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
