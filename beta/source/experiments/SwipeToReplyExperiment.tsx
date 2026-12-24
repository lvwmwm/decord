// Module ID: 12300
// Function ID: 12301
// Name: SwipeToReplyExperiment
// Dependencies: [12301, 12302, 12303, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12300 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12301 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12302 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12303 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
