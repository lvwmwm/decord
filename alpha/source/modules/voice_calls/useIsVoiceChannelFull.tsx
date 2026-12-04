// Module ID: 14232
// Function ID: 14233
// Name: useIsVoiceChannelFull
// Dependencies: [5089, 5150, 5424, 1082, 504, 5823, 2]
// Exports: default, useIsVoiceChannelLocked

// Module 14232 (useIsVoiceChannelFull)
import Constants from "Constants" /* 1082 */;
import ChannelUtils from "ChannelUtils" /* 5823 */;
import GuildStore from "GuildStore" /* 5089 */;
import PermissionStore from "PermissionStore" /* 5150 */;
import VoiceStateStore from "VoiceStateStore" /* 5424 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/voice_calls/useIsVoiceChannelFull.tsx");

export default function useIsVoiceChannelFull(arg0) {
  let closure_0;
  _require = arg0;
  let obj = require("get initialized");
  const items = [VoiceStateStore, GuildStore];
  return obj.useStateFromStores(items, () => {
    const obj = ChannelUtils;
    return obj.isChannelFull(closure_0, VoiceStateStore, GuildStore);
  });
};
export function useIsVoiceChannelLocked(channel) {
  _require = channel;
  const items = [PermissionStore];
  const items1 = [channel];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    const tmp2 = null == channel || !PermissionStore.can(Permissions.CONNECT, tmp);
    return tmp2;
  }, items1);
}
