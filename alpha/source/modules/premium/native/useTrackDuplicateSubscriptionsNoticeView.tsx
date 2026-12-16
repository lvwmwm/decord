// Module ID: 14257
// Function ID: 14258
// Name: useTrackDuplicateSubscriptionsNoticeView
// Dependencies: [19, 1071, 1259, 2]
// Exports: default

// Module 14257 (useTrackDuplicateSubscriptionsNoticeView)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let react = react_mod;
const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/premium/native/useTrackDuplicateSubscriptionsNoticeView.tsx");

export default function useTrackDuplicateSubscriptionsNoticeView(arg0, location_stack) {
  let ref;
  let closure_0 = arg0;
  react = react.useRef(false);
  const items = [arg0, location_stack];
  const effect = react.useEffect(() => {
    if (closure_0) {
      if (!ref.current) {
        ref.current = true;
        const obj2 = { type: "subscription_settings_duplicate_subscriptions", location_stack };
        const obj = AnalyticsUtilsDefault;
        obj.track(AnalyticEvents.TOOLTIP_VIEWED, obj2);
      }
    } else {
      ref.current = false;
    }
  }, items);
};
