// Module ID: 12823
// Function ID: 12824
// Name: useConjureSharedProjectFrame
// Dependencies: [5250, 5262, 5330, 5340, 1392, 7997, 12824, 11037, 5490, 504, 6022, 1114, 4499, 2]
// Exports: default, openConjureSharedProjectFrame, useSharedFrameDestination, useSharedFrameDestinationLabel

// Module 12823 (useConjureSharedProjectFrame)
import utils_FunctionUtils from "utils/FunctionUtils" /* 5490 */;
import getSharedFrameDestinationDefault from "getSharedFrameDestination" /* 12824 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7997 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let tmp;
const openFrameDefault = tmp(11037);
function areDestinationsEqual(guildId, guildId2) {
  guildId = undefined;
  if (guildId != null) {
    guildId = guildId.guildId;
  }
  let guildId1;
  if (guildId2 != null) {
    guildId1 = guildId2.guildId;
  }
  let tmp3 = guildId === guildId1;
  if (tmp3) {
    let channelId;
    if (guildId != null) {
      channelId = guildId.channelId;
    }
    let channelId1;
    if (guildId2 != null) {
      channelId1 = guildId2.channelId;
    }
    tmp3 = channelId === channelId1;
  }
  return tmp3;
}
const result = size.fileFinishedImporting("modules/conjure/share/useConjureSharedProjectFrame.tsx");

export default function useConjureSharedProjectFrame(arg0, arg1, guildId) {
  let guildId2;
  let id;
  _require = arg0;
  guildId = arg1;
  guildId = guildId.guildId;
  let channelId = guildId.channelId;
  let obj = require("get initialized");
  const items = [ConjurePublishStatusStore, GuildStore, ChannelStore, PermissionStore];
  const items1 = [arg0, arg1, guildId, channelId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const obj = { guildId, channelId };
    return getSharedFrameDestinationDefault(project, application, obj);
  }, items1, areDestinationsEqual);
  if (null == stateFromStores) {
    return null;
  } else {
    ({ channelId: dependencyMap, guildId: ChannelStore } = stateFromStores);
    return () => {
      let channelId;
      let tmp4;
      let tmp6;
      const obj = { applicationId: id.id, channel: tmp4, launch: { entry: "share", sourceChannelId: channelId, sourceGuildId: tmp6.guildId } };
      tmp4 = null;
      const tmp2 = openFrameDefault;
      if (null != dependencyMap) {
        tmp4 = { guildId: ChannelStore, channelId: tmp3 };
        const obj2 = { guildId: ChannelStore, channelId: tmp3 };
      }
      channelId = guildId.channelId;
      const launched = tmp2(obj).launched;
      const obj3 = utils_FunctionUtils;
      obj3.ignoreErrors(launched);
      tmp6 = guildId;
    };
  }
};
export const getSharedFrameDestination = getSharedFrameDestinationDefault;
export function openConjureSharedProjectFrame(project, application, channelId) {
  let channelId2;
  let guildId;
  let obj4;
  let tmp4;
  const tmp3 = getSharedFrameDestinationDefault(project, application, channelId);
  if (null == tmp3) {
    return false;
  } else {
    ({ channelId: channelId2, guildId } = tmp3);
    const obj2 = { applicationId: application.id, channel: tmp4, launch: obj4 };
    tmp4 = null;
    const tmpResult = openFrameDefault;
    if (null != channelId2) {
      tmp4 = { guildId, channelId: channelId2 };
      const obj = { guildId, channelId: channelId2 };
    }
    channelId = channelId.channelId;
    obj4 = { entry: "share", sourceChannelId: channelId, sourceGuildId: channelId.guildId };
    const launched = tmpResult(obj2).launched;
    const obj3 = utils_FunctionUtils;
    obj3.ignoreErrors(launched);
    return true;
  }
}
export function useSharedFrameDestination(project, application, guildId) {
  _require = project;
  let closure_1 = application;
  guildId = guildId.guildId;
  const channelId = guildId.channelId;
  const items = [ConjurePublishStatusStore, GuildStore, channelId, PermissionStore];
  const items1 = [project, application, guildId, channelId];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    const obj = { guildId, channelId };
    return getSharedFrameDestinationDefault(project, application, obj);
  }, items1, areDestinationsEqual);
}
export function useSharedFrameDestinationLabel(project, application, guildId) {
  _require = project;
  importDefault = application;
  guildId = guildId.guildId;
  const channelId = guildId.channelId;
  const tmp = _require;
  let obj = require("get initialized");
  const items = [ConjurePublishStatusStore, GuildStore, channelId, PermissionStore];
  const items1 = [project, application, guildId, channelId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const obj = { guildId, channelId };
    return getSharedFrameDestinationDefault(project, application, obj);
  }, items1, areDestinationsEqual);
  let channelId1;
  const tmp3 = channelId;
  if (stateFromStores != null) {
    channelId1 = stateFromStores.channelId;
  }
  if (channelId1 == null) {
    channelId1 = null;
  }
  const items2 = [tmp3, UserStore, RelationshipStore];
  const items3 = [channelId1];
  const tmpResult = tmp(guildId[9]);
  const str = tmpResult.useStateFromStores(items2, () => {
    if (null == channelId1) {
      return null;
    } else {
      const channel = channelId.getChannel(tmp);
      let channelName = null;
      if (null != channel) {
        const obj = channelId1(guildId[10]);
        channelName = obj.computeChannelName(channel, UserStore, RelationshipStore);
      }
      return channelName;
    }
  }, items3);
  if (null == stateFromStores) {
    return null;
  } else {
    if (null != stateFromStores.channelId) {
      if (null != str) {
        if ("" !== str.trim()) {
          let combined = str;
          if (str.length > 20) {
            const _HermesInternal = HermesInternal;
            combined = "" + str.slice(0, 19) + "\u2026";
          }
          const intl2 = tmp(tmp2[11]).intl;
          const obj2 = { channel: combined };
          return intl2.formatToPlainString(require("module_4499").nGJWhR, obj2);
        }
      }
    }
    let stringResult = null;
    if (null == stateFromStores.channelId) {
      const intl = tmp(tmp2[11]).intl;
      stringResult = intl.string(require("module_4499")["M+VBRg"]);
    }
    return stringResult;
  }
}
