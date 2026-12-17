// Module ID: 11967
// Function ID: 11968
// Name: SwipeToReplyExperiment
// Dependencies: [11968, 11969, 11970, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11967 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11968 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11969 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11970 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
