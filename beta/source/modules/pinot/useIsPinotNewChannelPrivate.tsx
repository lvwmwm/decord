// Module ID: 9158
// Function ID: 9159
// Name: useIsPinotNewChannelPrivate
// Dependencies: [5037, 5094, 5059, 504, 9155, 2]
// Exports: useIsPinotNewChannelPrivate

// Module 9158 (useIsPinotNewChannelPrivate)
import PinotEligibility from "PinotEligibility" /* 9155 */;
import ChannelStore from "ChannelStore" /* 5037 */;
import GuildRoleStore from "GuildRoleStore" /* 5094 */;
import GuildStore from "GuildStore" /* 5059 */;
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
