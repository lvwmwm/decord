// Module ID: 11988
// Function ID: 11989
// Name: SwipeToReplyExperiment
// Dependencies: [11989, 11990, 11991, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11988 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11989 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11990 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11991 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
