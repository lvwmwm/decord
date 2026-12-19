// Module ID: 10214
// Function ID: 10215
// Name: PurchaseSurveyActions
// Dependencies: [502, 1459, 5666, 5679, 2]
// Exports: fireCheckoutSucceededSurvey

// Module 10214 (PurchaseSurveyActions)
import LRUCacheDefault from "LRUCache" /* 1459 */;
import QualtricsActionCreators from "QualtricsActionCreators" /* 5666 */;
import SurveyActionTypes from "SurveyActionTypes" /* 5679 */;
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
