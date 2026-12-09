// Module ID: 16967
// Function ID: 16968
// Name: bountyError
// Dependencies: [16953, 5899, 16968, 2]
// Exports: openBountyRewardClaimErrorToast

// Module 16967 (bountyError)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5899 */;
import BountiesModalConstants from "BountiesModalConstants" /* 16953 */;
import BountyRewardClaimErrorUtils from "BountyRewardClaimErrorUtils" /* 16968 */;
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
