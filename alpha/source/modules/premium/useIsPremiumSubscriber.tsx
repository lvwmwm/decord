// Module ID: 15114
// Function ID: 15115
// Name: useIsPremiumSubscriber
// Dependencies: [1391, 1393, 504, 2116, 2]
// Exports: useIsPremiumSubscriber

// Module 15114 (useIsPremiumSubscriber)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import PremiumTypeUtils from "PremiumTypeUtils" /* 2116 */;
import UserStore from "UserStore" /* 1391 */;
import size from "module_2" /* 2 */;

const PremiumTypes = PremiumConstants.PremiumTypes;
const result = size.fileFinishedImporting("modules/premium/useIsPremiumSubscriber.tsx");

export function useIsPremiumSubscriber(TIER_2) {
  if (TIER_2 === undefined) {
    TIER_2 = PremiumTypes.TIER_2;
  }
  let obj = TIER_2(504);
  const items = [UserStore];
  return obj.useStateFromStores(items, () => {
    const currentUser = UserStore.getCurrentUser();
    const obj = PremiumTypeUtils;
    return obj.isPremiumExactly(currentUser, TIER_2);
  });
}
