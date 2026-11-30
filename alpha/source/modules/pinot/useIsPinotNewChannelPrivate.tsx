// Module ID: 8555
// Function ID: 8556
// Name: useIsPinotNewChannelPrivate
// Dependencies: [4893, 4950, 4915, 504, 8552, 2]
// Exports: useIsPinotNewChannelPrivate

// Module 8555 (useIsPinotNewChannelPrivate)
import PinotEligibility from "PinotEligibility" /* 8552 */;
import ChannelStore from "ChannelStore" /* 4893 */;
import GuildRoleStore from "GuildRoleStore" /* 4950 */;
import GuildStore from "GuildStore" /* 4915 */;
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
