// Module ID: 19588
// Function ID: 19589
// Name: usePostableChannelCount
// Dependencies: [5134, 5136, 1071, 504, 1083, 2]
// Exports: default

// Module 19588 (usePostableChannelCount)
import Constants from "Constants" /* 1071 */;
import BigFlagUtilsAll from "BigFlagUtils" /* 1083 */;
import GuildChannelStore2 from "GuildChannelStore" /* 5134 */;
import PermissionStore from "PermissionStore" /* 5136 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const GuildChannelStore = GuildChannelStore2;
let _require, can, channel;

let closure_4 = GuildChannelStore2.GUILD_SELECTABLE_CHANNELS_KEY;
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/guild/usePostableChannelCount.tsx");

export default function useSendMessageChannelCount(arg0) {
  let closure_0;
  let constants;
  _require = arg0;
  let obj = require("get initialized");
  let items = [GuildChannelStore];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => {
    let items = GuildChannelStore.getChannels(closure_0)[closure_4];
    if (items == null) {
      items = [];
    }
    return items;
  }, items1);
  let num = 0;
  if (0 !== stateFromStores.length) {
    num = stateFromStores.filter((channel) => {
      channel = channel.channel;
      can = can.can;
      const obj = BigFlagUtilsAll;
      return can(obj.combine(constants.SEND_MESSAGES, constants.VIEW_CHANNEL), channel);
    }).length;
  }
  return num;
};
