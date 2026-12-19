// Module ID: 20733
// Function ID: 20734
// Name: UserOfferManager
// Dependencies: [1391, 6123, 7687, 2116, 8702, 2]

// Module 20733 (UserOfferManager)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2116 */;
import UserOfferActionCreators from "UserOfferActionCreators" /* 8702 */;
import UserStore from "UserStore" /* 1391 */;
import UserOfferStore from "UserOfferStore" /* 6123 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7687 */;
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
