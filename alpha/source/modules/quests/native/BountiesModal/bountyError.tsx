// Module ID: 17065
// Function ID: 17066
// Name: bountyError
// Dependencies: [17050, 5950, 17066, 2]
// Exports: openBountyRewardClaimErrorToast

// Module 17065 (bountyError)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5950 */;
import BountiesModalConstants from "BountiesModalConstants" /* 17050 */;
import BountyRewardClaimErrorUtils from "BountyRewardClaimErrorUtils" /* 17066 */;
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
