// Module ID: 12302
// Function ID: 12303
// Name: SwipeToReplyExperiment
// Dependencies: [12303, 12304, 12305, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12302 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12303 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12304 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12305 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
