// Module ID: 9119
// Function ID: 9120
// Name: useIsPinotNewChannelPrivate
// Dependencies: [5003, 5060, 5025, 504, 9116, 2]
// Exports: useIsPinotNewChannelPrivate

// Module 9119 (useIsPinotNewChannelPrivate)
import PinotEligibility from "PinotEligibility" /* 9116 */;
import ChannelStore from "ChannelStore" /* 5003 */;
import GuildRoleStore from "GuildRoleStore" /* 5060 */;
import GuildStore from "GuildStore" /* 5025 */;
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
