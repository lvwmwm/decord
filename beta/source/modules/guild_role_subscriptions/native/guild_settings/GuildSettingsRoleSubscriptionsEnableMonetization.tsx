// Module ID: 20277
// Function ID: 20278
// Name: GuildSettingsRoleSubscriptionsEnableMonetization
// Dependencies: [19, 4915, 21, 504, 20213, 18409, 1112, 2]
// Exports: default

// Module 20277 (GuildSettingsRoleSubscriptionsEnableMonetization)
import Fragment from "Fragment" /* 21 */;
import UnavailableNoticeDefault from "UnavailableNotice" /* 18409 */;
import PlaceholderDefault from "Placeholder" /* 20213 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 4915 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/guild_settings/GuildSettingsRoleSubscriptionsEnableMonetization.tsx");

export default function GuildSubscriptionEnableMonetization(guildId) {
  let tmp5;
  guildId = guildId.guildId;
  const items = [GuildStore];
  const obj = guildId(504);
  if (null == obj.useStateFromStores(items, () => GuildStore.getGuild(guildId))) {
    tmp5 = jsx(PlaceholderDefault, {});
  } else {
    UnavailableNoticeDefault;
    const intl = tmp(1112).intl;
    const intl2 = tmp(1112).intl;
    tmp5 = <tmp8 brightTitle title={intl.string(guildId(1112).t.KeeWp0)} description={intl2.string(guildId(1112).t["tJLG+L"])} />;
  }
  return tmp5;
};
