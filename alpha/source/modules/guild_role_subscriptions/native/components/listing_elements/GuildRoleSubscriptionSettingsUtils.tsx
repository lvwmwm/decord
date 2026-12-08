// Module ID: 18862
// Function ID: 18863
// Name: GuildRoleSubscriptionSettingsUtils
// Dependencies: [5114, 5941, 2]
// Exports: getCoverImageURI

// Module 18862 (GuildRoleSubscriptionSettingsUtils)
import StoreUtils from "StoreUtils" /* 5941 */;
import GuildRoleSubscriptionsStore from "GuildRoleSubscriptionsStore" /* 5114 */;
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
