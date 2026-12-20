// Module ID: 12143
// Function ID: 12144
// Name: SwipeToReplyExperiment
// Dependencies: [12144, 12145, 12146, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12143 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12144 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12145 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12146 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
