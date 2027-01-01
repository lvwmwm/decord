// Module ID: 20947
// Function ID: 20948
// Name: UserOfferManager
// Dependencies: [1392, 6222, 7786, 2117, 8809, 2]

// Module 20947 (UserOfferManager)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2117 */;
import UserOfferActionCreators from "UserOfferActionCreators" /* 8809 */;
import UserStore from "UserStore" /* 1392 */;
import UserOfferStore from "UserOfferStore" /* 6222 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7786 */;
import size from "module_2" /* 2 */;

let currentUser;

class UserOfferManager extends AutomaticLifecycleManager {
  constructor() {
    let fetchingOffer;
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.actions = {
      POST_CONNECTION_OPEN() {
        return require.handlePostConnectionOpen();
      }
    };
    applyArgumentsResult.handlePostConnectionOpen = function handlePostConnectionOpen() {
      currentUser = currentUser.getCurrentUser();
      let isPremiumResult = null == currentUser || !currentUser.verified;
      if (!isPremiumResult) {
        const obj = PremiumTypeUtils;
        isPremiumResult = obj.isPremium(currentUser);
      }
      if (!isPremiumResult) {
        isPremiumResult = fetchingOffer.isFetchingOffer();
      }
      if (!isPremiumResult) {
        const obj2 = UserOfferActionCreators;
        const userOffer = obj2.fetchUserOffer("MobilePremiumOfferManager");
      }
    };
    return applyArgumentsResult;
  }
}
const userOfferManager = new UserOfferManager();
const result = size.fileFinishedImporting("modules/premium/native/UserOfferManager.tsx");

export default userOfferManager;
