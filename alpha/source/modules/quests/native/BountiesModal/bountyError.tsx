// Module ID: 17086
// Function ID: 17087
// Name: bountyError
// Dependencies: [17071, 5953, 17087, 2]
// Exports: openBountyRewardClaimErrorToast

// Module 17086 (bountyError)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5953 */;
import BountiesModalConstants from "BountiesModalConstants" /* 17071 */;
import BountyRewardClaimErrorUtils from "BountyRewardClaimErrorUtils" /* 17087 */;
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
