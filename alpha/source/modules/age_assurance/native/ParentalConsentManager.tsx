// Module ID: 20248
// Function ID: 20249
// Name: ParentalConsentManager
// Dependencies: [1071, 7562, 20249, 8156, 2]

// Module 20248 (ParentalConsentManager)
import Constants from "Constants" /* 1071 */;
import AppStoreAgeSignalReport from "AppStoreAgeSignalReport" /* 8156 */;
import AppStoreConsentReinstatement from "AppStoreConsentReinstatement" /* 20249 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7562 */;
import size from "module_2" /* 2 */;

const AppStates = Constants.AppStates;
class ParentalConsentManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.actions = {
      CONNECTION_OPEN_SUPPLEMENTAL() {
        const obj = AppStoreConsentReinstatement;
        const result = obj.isAppStoreConsentReinstatementEnabledForSession();
        const obj2 = AppStoreAgeSignalReport;
        const result1 = obj2.beginAppStoreAgeSignalReport(result);
        const obj3 = AppStoreConsentReinstatement;
        const result2 = obj3.beginAppStoreConsentReinstatement();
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
