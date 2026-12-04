// Module ID: 12025
// Function ID: 12026
// Name: SwipeToReplyExperiment
// Dependencies: [12026, 12027, 12028, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12025 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12026 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12027 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12028 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
