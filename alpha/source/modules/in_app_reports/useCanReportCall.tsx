// Module ID: 14324
// Function ID: 14325
// Name: useCanReportCall
// Dependencies: [5262, 5594, 5302, 504, 14325, 14326, 2]
// Exports: default

// Module 14324 (useCanReportCall)
import useIsGuildOwnerDefault from "useIsGuildOwner" /* 14325 */;
import GuildStore from "GuildStore" /* 5262 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5594 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, guild_id;

const result = size.fileFinishedImporting("modules/in_app_reports/useCanReportCall.tsx");

export default function useCanReportCall(arg0, location) {
  _require = arg0;
  const obj = require("get initialized");
  const items = [GuildStore];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => {
    guild_id = undefined;
    const getGuild = GuildStore.getGuild;
    if (guild_id != null) {
      guild_id = guild_id.guild_id;
    }
    return getGuild(guild_id);
  }, items1);
  const items2 = [SelectedChannelStore, RTCConnectionStore];
  const items3 = [arg0];
  const tmp2 = useIsGuildOwnerDefault(stateFromStores);
  const obj2 = require("get initialized");
  let stateFromStores1 = obj2.useStateFromStores(items2, () => {
    const isConnectedResult = null != guild_id && obj.isGuildVoice() && null != obj.guild_id && SelectedChannelStore.getVoiceChannelId() === obj.id && RTCConnectionStore.isConnected();
    return isConnectedResult;
  }, items3);
  const useIsIarCallReportingEnabled = require("IarCallReportingExperiment").useIsIarCallReportingEnabled;
  require("IarCallReportingExperiment");
  if (stateFromStores1) {
    stateFromStores1 = !tmp2;
  }
  return useIsIarCallReportingEnabled(location, stateFromStores1);
};
