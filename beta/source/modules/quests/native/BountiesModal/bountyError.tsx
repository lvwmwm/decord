// Module ID: 16548
// Function ID: 16549
// Name: bountyError
// Dependencies: [16534, 5726, 16549, 2]
// Exports: openBountyRewardClaimErrorToast

// Module 16548 (bountyError)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5726 */;
import BountiesModalConstants from "BountiesModalConstants" /* 16534 */;
import BountyRewardClaimErrorUtils from "BountyRewardClaimErrorUtils" /* 16549 */;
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
