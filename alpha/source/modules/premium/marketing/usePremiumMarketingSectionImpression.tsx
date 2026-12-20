// Module ID: 14344
// Function ID: 14345
// Name: usePremiumMarketingSectionImpression
// Dependencies: [19, 7734, 5834, 1267, 2]
// Exports: default

// Module 14344 (usePremiumMarketingSectionImpression)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import useTrackImpression from "useTrackImpression" /* 5834 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7734 */;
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
