// Module ID: 12557
// Function ID: 12558
// Name: useConjureSharedProjectFrame
// Dependencies: [5185, 5167, 5179, 5247, 12558, 504, 12412, 5496, 5508, 12559, 10924, 5434, 2]
// Exports: default

// Module 12557 (useConjureSharedProjectFrame)
import GuildRecord from "GuildRecord" /* 5185 */;
import utils_FunctionUtils from "utils/FunctionUtils" /* 5434 */;
import openFrameDefault from "openFrame" /* 10924 */;
import findLoadedAppChannelDefault from "findLoadedAppChannel" /* 12559 */;
import ChannelStore from "ChannelStore" /* 5167 */;
import GuildStore from "GuildStore" /* 5179 */;
import PermissionStore from "PermissionStore" /* 5247 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function useSharedFrameDestination(project, application, channelId) {
  let guild_id;
  _require = channelId;
  let tmp = guild_id;
  const id = application.id;
  guild_id = null;
  let tmp2 = id(guild_id[4])(project);
  if ("guild" === project.install_scope) {
    guild_id = project.guild_id;
  }
  const items = [GuildStore];
  const items1 = [guild_id];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(guild_id);
    const tmp2 = null != guild && !isGuildLurker(guild);
    return tmp2;
  }, items1);
  const obj2 = require("getFrameSurfaces");
  const frameSurfaces = obj2.getFrameSurfaces(application);
  const supported_surfaces = project.supported_surfaces;
  let hasItem;
  if (supported_surfaces != null) {
    hasItem = supported_surfaces.includes(tmp4(tmp[7]).ConjureSupportedSurface.ACTIVITY);
  }
  if (hasItem) {
    hasItem = frameSurfaces.has(tmp4(tmp[8]).EmbeddedSurfaceType.MAIN);
  }
  let hasItem2 = !hasItem;
  if (hasItem2) {
    const supported_surfaces2 = project.supported_surfaces;
    let hasItem1;
    if (supported_surfaces2 != null) {
      hasItem1 = supported_surfaces2.includes(tmp4(tmp[7]).ConjureSupportedSurface.APP_CHANNEL);
    }
    hasItem2 = hasItem1;
  }
  if (hasItem2) {
    hasItem2 = frameSurfaces.has(tmp4(tmp[8]).EmbeddedSurfaceType.APP_CHANNEL);
  }
  const items2 = [hasItem2, PermissionStore];
  const items3 = [hasItem2, stateFromStores, guild_id, id, channelId.channelId];
  const tmp4Result = require("get initialized");
  const stateFromStores1 = tmp4Result.useStateFromStores(items2, () => {
    let tmp = null;
    if (hasItem2) {
      tmp = null;
      if (stateFromStores) {
        tmp = null;
        if (null != guild_id) {
          const tmp8 = findLoadedAppChannelDefault(tmp3, id, channelId.channelId);
          channelId = undefined;
          if (tmp8 != null) {
            channelId = tmp8.channelId;
          }
          if (channelId == null) {
            channelId = null;
          }
          tmp = channelId;
        }
      }
    }
    return tmp;
  }, items3);
  let tmp10 = null;
  if (tmp2) {
    tmp10 = null;
    if (stateFromStores) {
      tmp10 = null;
      if (null != guild_id) {
        tmp10 = null;
        if (project.application_id === id) {
          if (hasItem) {
            tmp10 = { guildId: guild_id, channelId: stateFromStores1 };
            const obj3 = { guildId: guild_id, channelId: stateFromStores1 };
          } else {
            tmp10 = null;
          }
        }
      }
    }
  }
  return tmp10;
}
const isGuildLurker = GuildRecord.isGuildLurker;
const result = size.fileFinishedImporting("modules/conjure/share/useConjureSharedProjectFrame.tsx");

export default function useConjureSharedProjectFrame(project, application, channelId) {
  let guildId;
  const tmp = useSharedFrameDestination(project, application, channelId);
  if (null == tmp) {
    return null;
  } else {
    ({ channelId: dependencyMap, guildId: isGuildLurker } = tmp);
    return () => {
      let tmp4;
      let tmp6;
      const obj = { applicationId: application.id, channel: tmp4, launch: { entry: "share", sourceChannelId: channelId, sourceGuildId: tmp6.guildId } };
      tmp4 = null;
      const tmp2 = openFrameDefault;
      if (null != dependencyMap) {
        tmp4 = { guildId: isGuildLurker, channelId: tmp3 };
        const obj2 = { guildId: isGuildLurker, channelId: tmp3 };
      }
      channelId = channelId.channelId;
      const launched = tmp2(obj).launched;
      const obj3 = utils_FunctionUtils;
      obj3.ignoreErrors(launched);
      tmp6 = channelId;
    };
  }
};
export { useSharedFrameDestination };
