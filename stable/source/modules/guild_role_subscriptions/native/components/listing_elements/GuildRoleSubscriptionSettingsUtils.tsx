// Module ID: 18471
// Function ID: 18472
// Name: GuildRoleSubscriptionSettingsUtils
// Dependencies: [5026, 5861, 2]
// Exports: getCoverImageURI

// Module 18471 (GuildRoleSubscriptionSettingsUtils)
import StoreUtils from "StoreUtils" /* 5861 */;
import GuildRoleSubscriptionsStore from "GuildRoleSubscriptionsStore" /* 5026 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/components/listing_elements/GuildRoleSubscriptionSettingsUtils.tsx");

export function getCoverImageURI(subscriptionsSettings) {
  const applicationIdForGuild = GuildRoleSubscriptionsStore.getApplicationIdForGuild(subscriptionsSettings.guild_id);
  let uri = "";
  const tmp2 = null != applicationIdForGuild && null != subscriptionsSettings.cover_image_asset;
  if (tmp2) {
    const obj = StoreUtils;
    uri = obj.getAssetURL(applicationIdForGuild, subscriptionsSettings.cover_image_asset, 1024);
  }
  return { uri };
}
