// Module ID: 14585
// Function ID: 14586
// Name: usePremiumMarketingSectionImpression
// Dependencies: [19, 7835, 5933, 1267, 2]
// Exports: default

// Module 14585 (usePremiumMarketingSectionImpression)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import useTrackImpression from "useTrackImpression" /* 5933 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7835 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let importDefault;

const result = size.fileFinishedImporting("modules/premium/marketing/usePremiumMarketingSectionImpression.tsx");

export default function usePremiumMarketingSectionImpression(arg0) {
  let ref;
  const analyticsLocations = useAnalyticsLocationsDefault(arg0).analyticsLocations;
  importDefault = react.useRef(false);
  const items = [analyticsLocations];
  return react.useCallback((arg0) => {
    let obj2;
    const tmp = arg0 && !ref.current;
    if (tmp) {
      ref.current = true;
      const obj = { type: discord_common_AnalyticsUtils.ImpressionTypes.VIEW, name: discord_common_AnalyticsUtils.ImpressionNames.PREMIUM_MARKETING_SURFACE, properties: obj2 };
      const trackImpression = useTrackImpression.trackImpression;
      useTrackImpression;
      obj2 = { location_stack: analyticsLocations };
      trackImpression(obj, false, true);
    }
  }, items);
};
