// Module ID: 16837
// Function ID: 16838
// Name: bountyError
// Dependencies: [16823, 5925, 16838, 2]
// Exports: openBountyRewardClaimErrorToast

// Module 16837 (bountyError)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5925 */;
import BountiesModalConstants from "BountiesModalConstants" /* 16823 */;
import BountyRewardClaimErrorUtils from "BountyRewardClaimErrorUtils" /* 16838 */;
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
