// Module ID: 20702
// Function ID: 20703
// Name: UserOfferManager
// Dependencies: [1390, 6127, 7690, 2115, 8705, 2]

// Module 20702 (UserOfferManager)
import PremiumTypeUtils from "PremiumTypeUtils" /* 2115 */;
import UserOfferActionCreators from "UserOfferActionCreators" /* 8705 */;
import UserStore from "UserStore" /* 1390 */;
import UserOfferStore from "UserOfferStore" /* 6127 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7690 */;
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
