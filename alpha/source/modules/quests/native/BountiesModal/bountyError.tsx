// Module ID: 17369
// Function ID: 17370
// Name: bountyError
// Dependencies: [17354, 6046, 17370, 2]
// Exports: openBountyRewardClaimErrorToast

// Module 17369 (bountyError)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6046 */;
import BountiesModalConstants from "BountiesModalConstants" /* 17354 */;
import BountyRewardClaimErrorUtils from "BountyRewardClaimErrorUtils" /* 17370 */;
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
