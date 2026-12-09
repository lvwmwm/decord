// Module ID: 8612
// Function ID: 8613
// Name: useIsPinotNewChannelPrivate
// Dependencies: [4950, 5007, 4972, 504, 8609, 2]
// Exports: useIsPinotNewChannelPrivate

// Module 8612 (useIsPinotNewChannelPrivate)
import PinotEligibility from "PinotEligibility" /* 8609 */;
import ChannelStore from "ChannelStore" /* 4950 */;
import GuildRoleStore from "GuildRoleStore" /* 5007 */;
import GuildStore from "GuildStore" /* 4972 */;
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
