// Module ID: 10333
// Function ID: 10334
// Name: PurchaseSurveyActions
// Dependencies: [502, 1460, 5764, 5777, 2]
// Exports: fireCheckoutSucceededSurvey

// Module 10333 (PurchaseSurveyActions)
import LRUCacheDefault from "LRUCache" /* 1460 */;
import QualtricsActionCreators from "QualtricsActionCreators" /* 5764 */;
import SurveyActionTypes from "SurveyActionTypes" /* 5777 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const map = new LRUCacheDefault({ max: 1000 });
const tmp2 = new LRUCacheDefault({ max: 1000 });
let result = size.fileFinishedImporting("modules/qualtrics/PurchaseSurveyActions.tsx");

export function fireCheckoutSucceededSurvey(arg0) {
  const isAuthenticatedResult = AuthenticationStore.isAuthenticated() && !map.has(arg0);
  if (isAuthenticatedResult) {
    const result = map.set(arg0, true);
    const obj = QualtricsActionCreators;
    obj.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.CHECKOUT_SUCCEEDED);
  }
}
