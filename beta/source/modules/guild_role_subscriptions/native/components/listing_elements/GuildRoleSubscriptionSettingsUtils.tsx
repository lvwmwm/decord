// Module ID: 18843
// Function ID: 18844
// Name: GuildRoleSubscriptionSettingsUtils
// Dependencies: [5111, 5938, 2]
// Exports: getCoverImageURI

// Module 18843 (GuildRoleSubscriptionSettingsUtils)
import StoreUtils from "StoreUtils" /* 5938 */;
import GuildRoleSubscriptionsStore from "GuildRoleSubscriptionsStore" /* 5111 */;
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
