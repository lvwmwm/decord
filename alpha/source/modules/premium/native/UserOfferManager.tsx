// Module ID: 20353
// Function ID: 20354
// Name: UserOfferManager
// Dependencies: [1389, 6003, 1082, 7563, 1381, 2113, 8554, 2]

// Module 20353 (UserOfferManager)
import Constants from "Constants" /* 1082 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import PremiumTypeUtils from "PremiumTypeUtils" /* 2113 */;
import UserOfferActionCreators from "UserOfferActionCreators" /* 8554 */;
import UserStore from "UserStore" /* 1389 */;
import UserOfferStore from "UserOfferStore" /* 6003 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7563 */;
import size from "module_2" /* 2 */;

let currentUser;

const PaymentGateways = Constants.PaymentGateways;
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
      let tmp4;
      currentUser = currentUser.getCurrentUser();
      const obj = PlatformUtils;
      if (obj.isIOS()) {
        tmp4 = { offerId: "t", paymentGatewayOverride: constants.APPLE_ADVANCED_COMMERCE };
      }
      let isPremiumResult = null == currentUser || !currentUser.verified;
      if (!isPremiumResult) {
        const tmp2Result = PremiumTypeUtils;
        isPremiumResult = tmp2Result.isPremium(currentUser);
      }
      if (!isPremiumResult) {
        isPremiumResult = fetchingOffer.isFetchingOffer();
      }
      if (!isPremiumResult) {
        const tmp2Result2 = UserOfferActionCreators;
        const userOffer = tmp2Result2.fetchUserOffer("MobilePremiumOfferManager", true, tmp4);
      }
    };
    return applyArgumentsResult;
  }
}
const userOfferManager = new UserOfferManager();
const result = size.fileFinishedImporting("modules/premium/native/UserOfferManager.tsx");

export default userOfferManager;
