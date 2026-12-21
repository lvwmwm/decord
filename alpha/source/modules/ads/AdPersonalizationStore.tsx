// Module ID: 15955
// Function ID: 15956
// Name: AdPersonalizationStore
// Dependencies: [504, 572, 2]

// Module 15955 (AdPersonalizationStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

function reset() {
  firstPartyLocked = false;
}
let firstPartyLocked = false;
const Store = get_initializedDefault.Store;
class AdPersonalizationStore extends Store {
  isFirstPartyLocked() {
    return firstPartyLocked;
  }
  isThirdPartyLocked() {
    return firstPartyLocked;
  }
}
const prototype = AdPersonalizationStore.prototype;
const obj = {
  AD_PERSONALIZATION_TOGGLES_RESTRICTED: function handleAdPersonalizationTogglesRestricted(disabled) {
    let flag = disabled.disabled;
    if (flag == null) {
      flag = false;
    }
    firstPartyLocked = disabled.firstPartyLocked;
    if (firstPartyLocked == null) {
      firstPartyLocked = flag;
    }
    if (!firstPartyLocked) {
      let thirdPartyLocked = disabled.thirdPartyLocked;
      if (thirdPartyLocked == null) {
        thirdPartyLocked = flag;
      }
      firstPartyLocked = thirdPartyLocked;
    }
  },
  CONNECTION_OPEN: reset,
  LOGOUT: reset
};
const adPersonalizationStore = new AdPersonalizationStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/ads/AdPersonalizationStore.tsx");

export default adPersonalizationStore;
