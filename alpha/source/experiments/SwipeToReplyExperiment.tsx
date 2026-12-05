// Module ID: 11734
// Function ID: 11735
// Name: SwipeToReplyExperiment
// Dependencies: [11735, 11736, 11737, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11734 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11735 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11736 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11737 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
