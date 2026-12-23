// Module ID: 9425
// Function ID: 9426
// Name: useIsPinotNewChannelPrivate
// Dependencies: [5250, 5305, 5262, 504, 9422, 2]
// Exports: useIsPinotNewChannelPrivate

// Module 9425 (useIsPinotNewChannelPrivate)
import PinotEligibility from "PinotEligibility" /* 9422 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildRoleStore from "GuildRoleStore" /* 5305 */;
import GuildStore from "GuildStore" /* 5262 */;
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
