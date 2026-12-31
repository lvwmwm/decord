// Module ID: 12244
// Function ID: 12245
// Name: ChannelGuildNSFW
// Dependencies: [19, 5262, 21, 504, 12245, 6094, 12246, 12247, 2]
// Exports: default

// Module 12244 (ChannelGuildNSFW)
import Fragment from "Fragment" /* 21 */;
import GuildNSFWDefault from "GuildNSFW" /* 12246 */;
import GatedContentDefault from "GatedContent" /* 12247 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5262 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/warnings/native/ChannelGuildNSFW.tsx");

export default function ChannelGuildNSFW(guildId) {
  let tmp11;
  guildId = guildId.guildId;
  const channel = guildId.channel;
  const items = [GuildStore];
  const obj = guildId(504);
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(guildId));
  const useAdminRestrictedServerGate = guildId(12245).useAdminRestrictedServerGate;
  guildId(12245);
  const obj2 = guildId(6094);
  const adminRestrictedServerGate = useAdminRestrictedServerGate(stateFromStores, obj2.isAdminRestrictedServerGateChannel(channel));
  if (null == adminRestrictedServerGate) {
    tmp11 = jsx(GuildNSFWDefault, { guildId, channelId: channel.id });
  } else {
    GatedContentDefault;
    const merged = Object.assign(adminRestrictedServerGate);
    tmp11 = <tmp7 guildId={guildId} channelId={channel.id} />;
  }
  return tmp11;
};
