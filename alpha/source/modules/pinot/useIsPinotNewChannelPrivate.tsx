// Module ID: 9155
// Function ID: 9156
// Name: useIsPinotNewChannelPrivate
// Dependencies: [5035, 5092, 5057, 504, 9152, 2]
// Exports: useIsPinotNewChannelPrivate

// Module 9155 (useIsPinotNewChannelPrivate)
import PinotEligibility from "PinotEligibility" /* 9152 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import GuildRoleStore from "GuildRoleStore" /* 5092 */;
import GuildStore from "GuildStore" /* 5057 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const result = size.fileFinishedImporting("modules/pinot/useIsPinotNewChannelPrivate.tsx");

export function useIsPinotNewChannelPrivate(guildId, categoryId) {
  _require = guildId;
  dependencyMap = categoryId;
  let obj = require("get initialized");
  const items = [ChannelStore, GuildStore, GuildRoleStore];
  const items1 = [guildId, categoryId];
  return obj.useStateFromStores(items, () => {
    let channel;
    if (null != categoryId) {
      channel = ChannelStore.getChannel(tmp);
    } else {
      channel = GuildStore.getGuild(guildId);
    }
    let tmp6 = null != channel;
    if (tmp6) {
      const obj = PinotEligibility;
      tmp6 = !obj.everyoneHasAccess(channel);
    }
    return tmp6;
  }, items1);
}
