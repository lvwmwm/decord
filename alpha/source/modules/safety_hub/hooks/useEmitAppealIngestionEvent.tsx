// Module ID: 12480
// Function ID: 12481
// Name: useEmitAppealIngestionEvent
// Dependencies: [19, 8011, 7985, 1071, 504, 12463, 12465, 1258, 2]
// Exports: useEmitAppealIngestionEvent

// Module 12480 (useEmitAppealIngestionEvent)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import SafetyHubConstants from "SafetyHubConstants" /* 7985 */;
import react from "react" /* 19 */;
import SafetyHubStore from "SafetyHubStore" /* 8011 */;
import size from "module_2" /* 2 */;

let closure_5 = SafetyHubConstants.SafetyHubAnalyticsActionSource;
const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/safety_hub/hooks/useEmitAppealIngestionEvent.tsx");

export function useEmitAppealIngestionEvent() {
  let AppealIngestion;
  let safetyHubAccountStanding;
  let stateFromStores;
  let obj = stateFromStores(safetyHubAccountStanding[4]);
  let items = [SafetyHubStore];
  stateFromStores = obj.useStateFromStores(items, () => SafetyHubStore.getAppealClassificationId());
  const obj2 = stateFromStores(safetyHubAccountStanding[5]);
  const safetyHubClassification = obj2.useSafetyHubClassification(stateFromStores);
  const obj3 = stateFromStores(safetyHubAccountStanding[6]);
  safetyHubAccountStanding = obj3.useSafetyHubAccountStanding();
  const items1 = [SafetyHubStore];
  const obj4 = stateFromStores(safetyHubAccountStanding[4]);
  const stateFromStores1 = obj4.useStateFromStores(items1, () => SafetyHubStore.getIsDsaEligible());
  const items2 = [safetyHubAccountStanding.state, stateFromStores, safetyHubClassification, stateFromStores1];
  return stateFromStores1.useCallback((action) => {
    let tmp3;
    const obj = { action, account_standing: safetyHubAccountStanding.state, classification_ids: tmp3, source: AppealIngestion.AppealIngestion, is_dsa_eligible: stateFromStores1, violation_type: safetyHubClassification.violationType };
    tmp3 = null;
    const track = AnalyticsUtilsDefault.track;
    const SAFETY_HUB_ACTION = AnalyticEvents.SAFETY_HUB_ACTION;
    AnalyticsUtilsDefault;
    if (null != stateFromStores) {
      const _Number = Number;
      const items = [Number(tmp2)];
      tmp3 = items;
    }
    track(SAFETY_HUB_ACTION, obj);
  }, items2);
}
