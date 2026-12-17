// Module ID: 17208
// Function ID: 17209
// Name: VirtualCurrencyAnalyticsUtil
// Dependencies: [1071, 1259, 2]
// Exports: trackOrbsClick

// Module 17208 (VirtualCurrencyAnalyticsUtil)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/virtual_currency/VirtualCurrencyAnalyticsUtil.tsx");

export function trackOrbsClick(arg0) {
  let ctaObject;
  let pageType;
  let sectionType;
  ({ pageType, sectionType, ctaObject } = arg0);
  const obj = AnalyticsUtilsDefault;
  obj.track(AnalyticEvents.ORBS_ENTRYPOINT_CLICKED, { location_page: pageType, location_section: sectionType, location_object: ctaObject });
}
