// Module ID: 5085
// Function ID: 5086
// Name: VersionedDismissibleContentUtils
// Dependencies: [5086, 8356, 5070, 14620, 15964, 2123, 15965, 5099, 2]
// Exports: getVersionedDismissibleContentCurrentVersion

// Module 5085 (VersionedDismissibleContentUtils)
import Server from "Server" /* 2123 */;
import dismissible_content from "dismissible_content" /* 5070 */;
import TypeUtils from "TypeUtils" /* 5099 */;
import AppLauncherBadgeUtils from "AppLauncherBadgeUtils" /* 15964 */;
import WideBannerDismissibleContentVersion from "WideBannerDismissibleContentVersion" /* 15965 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5086 */;
import CollectiblesMarketingsStore from "CollectiblesMarketingsStore" /* 8356 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/dismissible_content/VersionedDismissibleContentUtils.tsx");

export function getVersionedDismissibleContentCurrentVersion(id) {
  if (dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_ENTRY_MARKETING !== id) {
    if (dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_ENTRY_MARKETING_COACHMARK !== id) {
      if (dismissible_content.DismissibleContent.ACTIVITIES_VOICE_LAUNCHER_BADGE === id) {
        const obj = { storeState: EmbeddedActivitiesStore.getState(), surface: Server.EmbeddedActivitySurfaces.VOICE_LAUNCHER };
        const getNewestBadgeableVersion = AppLauncherBadgeUtils.getNewestBadgeableVersion;
        AppLauncherBadgeUtils;
        return getNewestBadgeableVersion(obj);
      } else {
        if (dismissible_content.DismissibleContent.GUILD_POWERUP_NEW_PERK_AVAILABLE_COACHMARK !== id) {
          if (dismissible_content.DismissibleContent.GUILD_POWERUP_NEW_PERK_AVAILABLE_BADGE !== id) {
            if (dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_WIDE_BANNER === id) {
              const tmpResult3 = WideBannerDismissibleContentVersion;
              return tmpResult3.getWideBannerDismissibleContentVersion();
            } else {
              if (dismissible_content.DismissibleContent.GAME_SHOP_ANNOUNCEMENT_MODAL !== id) {
                if (dismissible_content.DismissibleContent.SLAYER_STOREFRONT_VC_GIFTING_STREAM_HEADER_NEW_BADGE !== id) {
                  if (dismissible_content.DismissibleContent.SLAYER_STOREFRONT_VC_GIFTING_PANEL_APP_WIDGET_CTA !== id) {
                    if (dismissible_content.DismissibleContent.COLLECTIBLES_SHOP_GAME_SERVER_HOSTING_BANNER !== id) {
                      if (dismissible_content.DismissibleContent.CONTEXTUAL_REFERRAL_USER_DM_SIDEBAR_EMBED !== id) {
                        const tmpResult4 = TypeUtils;
                        tmpResult4.assertUnreachable(id, { andFail: false });
                        return 0;
                      }
                    }
                    return 0;
                  }
                }
              }
              return 1;
            }
          }
        }
        return 0;
      }
    }
  }
  const marketingBySurface = CollectiblesMarketingsStore.getMarketingBySurface(tmp(14620).CollectiblesMarketingSurface.MOBILE_SHOP_BUTTON);
  let num5;
  if (marketingBySurface != null) {
    num5 = marketingBySurface.version;
  }
  if (num5 == null) {
    num5 = 0;
  }
  return num5;
}
