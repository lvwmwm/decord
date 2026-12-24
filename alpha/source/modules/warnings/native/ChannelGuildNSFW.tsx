// Module ID: 12110
// Function ID: 12111
// Name: ChannelGuildNSFW
// Dependencies: [19, 5262, 21, 504, 12111, 6093, 12112, 12113, 2]
// Exports: default

// Module 12110 (ChannelGuildNSFW)
import Fragment from "Fragment" /* 21 */;
import GuildNSFWDefault from "GuildNSFW" /* 12112 */;
import GatedContentDefault from "GatedContent" /* 12113 */;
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
  const useAdminRestrictedServerGate = guildId(12111).useAdminRestrictedServerGate;
  guildId(12111);
  const obj2 = guildId(6093);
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
