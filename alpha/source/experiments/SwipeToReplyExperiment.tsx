// Module ID: 11780
// Function ID: 11781
// Name: SwipeToReplyExperiment
// Dependencies: [11781, 11782, 11783, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11780 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11781 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11782 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11783 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
