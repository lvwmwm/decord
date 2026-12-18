// Module ID: 20777
// Function ID: 20778
// Name: UserOfferManager
// Dependencies: [1391, 6151, 7715, 2116, 8730, 2]

// Module 20777 (UserOfferManager)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2116 */;
import UserOfferActionCreators from "UserOfferActionCreators" /* 8730 */;
import UserStore from "UserStore" /* 1391 */;
import UserOfferStore from "UserOfferStore" /* 6151 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7715 */;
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
