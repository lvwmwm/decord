// Module ID: 13357
// Function ID: 13358
// Name: GuildPowerupAnalytics
// Dependencies: [19, 1071, 1258, 2]
// Exports: useLogPowerupModalOpened

// Module 13357 (GuildPowerupAnalytics)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let react = react_mod;
const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/premium/powerups/analytics/GuildPowerupAnalytics.tsx");

export const ModalType = { DETAIL: "Boost Perk Shop Details", DEACTIVATE: "Boost Perk Shop Disable" };
export function useLogPowerupModalOpened(guildId, powerup, DEACTIVATE, sourceAnalyticsLocation) {
  let type;
  const guild_id = guildId;
  react = DEACTIVATE;
  const source_page = sourceAnalyticsLocation;
  const items = [DEACTIVATE, guildId, powerup.skuId, sourceAnalyticsLocation];
  const effect = react.useEffect(() => {
    const obj = AnalyticsUtilsDefault;
    const obj2 = { type, sku_id: powerup.skuId, guild_id, source_page };
    obj.track(AnalyticEvents.OPEN_MODAL, obj2);
  }, items);
}
