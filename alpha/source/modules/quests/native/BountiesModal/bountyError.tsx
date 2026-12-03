// Module ID: 16770
// Function ID: 16771
// Name: bountyError
// Dependencies: [16756, 5861, 16771, 2]
// Exports: openBountyRewardClaimErrorToast

// Module 16770 (bountyError)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5861 */;
import BountiesModalConstants from "BountiesModalConstants" /* 16756 */;
import BountyRewardClaimErrorUtils from "BountyRewardClaimErrorUtils" /* 16771 */;
import size from "module_2" /* 2 */;

const duration = BountiesModalConstants.BOUNTY_REWARD_CLAIM_FAILED_TOAST_DURATION_MS;
const result = size.fileFinishedImporting("modules/quests/native/BountiesModal/bountyError.tsx");

export function openBountyRewardClaimErrorToast(code) {
  let obj2;
  const obj = { text: obj2.resolveBountyRewardClaimErrorMessage(code), variant: "critical", duration };
  const open = ToastActionCreatorsDefault.open;
  ToastActionCreatorsDefault;
  obj2 = BountyRewardClaimErrorUtils;
  open("QUESTS_BOUNTIES_REWARD_CLAIM_FAILED", obj);
}
