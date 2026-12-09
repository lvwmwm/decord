// Module ID: 16969
// Function ID: 16970
// Name: bountyError
// Dependencies: [16955, 5901, 16970, 2]
// Exports: openBountyRewardClaimErrorToast

// Module 16969 (bountyError)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5901 */;
import BountiesModalConstants from "BountiesModalConstants" /* 16955 */;
import BountyRewardClaimErrorUtils from "BountyRewardClaimErrorUtils" /* 16970 */;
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
