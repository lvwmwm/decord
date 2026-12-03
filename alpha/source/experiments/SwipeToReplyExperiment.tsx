// Module ID: 11614
// Function ID: 11615
// Name: SwipeToReplyExperiment
// Dependencies: [11615, 11616, 11617, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11614 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11615 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11616 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11617 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
