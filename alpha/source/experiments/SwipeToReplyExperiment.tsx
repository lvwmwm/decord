// Module ID: 12186
// Function ID: 12187
// Name: SwipeToReplyExperiment
// Dependencies: [12187, 12188, 12189, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12186 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12187 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12188 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12189 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
