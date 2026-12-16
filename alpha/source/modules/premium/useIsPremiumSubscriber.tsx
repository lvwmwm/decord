// Module ID: 14926
// Function ID: 14927
// Name: useIsPremiumSubscriber
// Dependencies: [1390, 1392, 504, 2115, 2]
// Exports: useIsPremiumSubscriber

// Module 14926 (useIsPremiumSubscriber)
import PremiumConstants from "PremiumConstants" /* 1392 */;
import PremiumTypeUtils from "PremiumTypeUtils" /* 2115 */;
import UserStore from "UserStore" /* 1390 */;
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
