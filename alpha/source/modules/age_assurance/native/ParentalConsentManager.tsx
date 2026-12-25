// Module ID: 20824
// Function ID: 20825
// Name: ParentalConsentManager
// Dependencies: [1071, 7785, 8396, 20825, 2]

// Module 20824 (ParentalConsentManager)
import Constants from "Constants" /* 1071 */;
import AppStoreAgeSignalReport from "AppStoreAgeSignalReport" /* 8396 */;
import AppStoreConsentReinstatement from "AppStoreConsentReinstatement" /* 20825 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7785 */;
import size from "module_2" /* 2 */;

const AppStates = Constants.AppStates;
class ParentalConsentManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.actions = {
      CONNECTION_OPEN_SUPPLEMENTAL() {
        const obj = AppStoreAgeSignalReport;
        const result = obj.beginAppStoreAgeSignalReport();
        const obj2 = AppStoreConsentReinstatement;
        const result1 = obj2.beginAppStoreConsentReinstatement();
      },
      POST_CONNECTION_OPEN() {
        const obj = AppStoreAgeSignalReport;
        return obj.startPendingAppStoreAgeSignalReport();
      },
      APP_STATE_UPDATE(arg0) {
        return require.handleAppStateUpdate(arg0);
      },
      LOGOUT() {
        const obj = AppStoreConsentReinstatement;
        return obj.cancelAppStoreConsentReinstatement();
      }
    };
    return applyArgumentsResult;
  }
  handleAppStateUpdate(state) {
    if (state.state === AppStates.ACTIVE) {
      const obj = AppStoreAgeSignalReport;
      const result = obj.resumeAppStoreAgeSignalReport();
    }
  }
}
const prototype = ParentalConsentManager.prototype;
const parentalConsentManager = new ParentalConsentManager();
let result = size.fileFinishedImporting("modules/age_assurance/native/ParentalConsentManager.tsx");

export default parentalConsentManager;
