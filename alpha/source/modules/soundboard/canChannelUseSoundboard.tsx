// Module ID: 14374
// Function ID: 14375
// Name: canChannelUseSoundboard
// Dependencies: [5035, 5118, 5089, 1071, 504, 2]
// Exports: canSelectedVoiceChannelUseSoundboard, default, useCanChannelUseSoundboard

// Module 14374 (canChannelUseSoundboard)
import ChannelStore from "ChannelStore" /* 5035 */;
import PermissionStore from "PermissionStore" /* 5118 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5089 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let hasOwnProperty;
let metroRequire;
({ ChannelTypesSets: hasOwnProperty, Permissions: metroRequire } = Constants);
const result = size.fileFinishedImporting("modules/soundboard/canChannelUseSoundboard.tsx");

export default function canChannelUseSoundboard(type) {
  if (null == type) {
    return false;
  } else {
    const CALLABLE = hasOwnProperty.CALLABLE;
    if (CALLABLE.has(type.type)) {
      return true;
    } else {
      const canResult = PermissionStore.can(metroRequire.USE_SOUNDBOARD, type);
      const canResult1 = PermissionStore.can(metroRequire.SPEAK, type);
      const tmp6 = type.isGuildVoiceOrThread() && canResult && canResult1;
      return tmp6;
    }
  }
};
export function canSelectedVoiceChannelUseSoundboard() {
  const channel = ChannelStore.getChannel(SelectedChannelStore.getVoiceChannelId());
  let flag = false;
  if (null != channel) {
    const CALLABLE = hasOwnProperty.CALLABLE;
    flag = true;
    if (!CALLABLE.has(channel.type)) {
      const canResult = PermissionStore.can(metroRequire.USE_SOUNDBOARD, channel);
      const canResult1 = PermissionStore.can(metroRequire.SPEAK, channel);
      flag = channel.isGuildVoiceOrThread() && canResult && canResult1;
      channel.isGuildVoiceOrThread() && canResult && canResult1;
    }
  }
  return flag;
}
export function useCanChannelUseSoundboard(stateFromStores2) {
  _require = stateFromStores2;
  const items = [PermissionStore];
  const items1 = [stateFromStores2];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    let flag = false;
    if (null != stateFromStores2) {
      const CALLABLE = hasOwnProperty.CALLABLE;
      flag = true;
      if (!CALLABLE.has(stateFromStores2.type)) {
        const canResult = PermissionStore.can(metroRequire.USE_SOUNDBOARD, stateFromStores2);
        const canResult1 = PermissionStore.can(metroRequire.SPEAK, stateFromStores2);
        flag = stateFromStores2.isGuildVoiceOrThread() && canResult && canResult1;
        stateFromStores2.isGuildVoiceOrThread() && canResult && canResult1;
      }
    }
    return flag;
  }, items1);
}
