// Module ID: 17699
// Function ID: 17700
// Name: bountyError
// Dependencies: [17684, 6117, 17700, 2]
// Exports: openBountyRewardClaimErrorToast

// Module 17699 (bountyError)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import BountiesModalConstants from "BountiesModalConstants" /* 17684 */;
import BountyRewardClaimErrorUtils from "BountyRewardClaimErrorUtils" /* 17700 */;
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
