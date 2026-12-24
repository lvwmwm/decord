// Module ID: 20878
// Function ID: 20879
// Name: UserOfferManager
// Dependencies: [1392, 6221, 7785, 2117, 8810, 2]

// Module 20878 (UserOfferManager)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2117 */;
import UserOfferActionCreators from "UserOfferActionCreators" /* 8810 */;
import UserStore from "UserStore" /* 1392 */;
import UserOfferStore from "UserOfferStore" /* 6221 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7785 */;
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
