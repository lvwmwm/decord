// Module ID: 11614
// Function ID: 11615
// Name: ChannelGuildNSFW
// Dependencies: [19, 5075, 21, 504, 11615, 5893, 11616, 11617, 2]
// Exports: default

// Module 11614 (ChannelGuildNSFW)
import Fragment from "Fragment" /* 21 */;
import GuildNSFWDefault from "GuildNSFW" /* 11616 */;
import GatedContentDefault from "GatedContent" /* 11617 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5075 */;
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
  const useAdminRestrictedServerGate = guildId(11615).useAdminRestrictedServerGate;
  guildId(11615);
  const obj2 = guildId(5893);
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
