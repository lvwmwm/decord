// Module ID: 17550
// Function ID: 17551
// Name: bountyError
// Dependencies: [17535, 6116, 17551, 2]
// Exports: openBountyRewardClaimErrorToast

// Module 17550 (bountyError)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import BountiesModalConstants from "BountiesModalConstants" /* 17535 */;
import BountyRewardClaimErrorUtils from "BountyRewardClaimErrorUtils" /* 17551 */;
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
