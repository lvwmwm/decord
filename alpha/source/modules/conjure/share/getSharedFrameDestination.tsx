// Module ID: 12832
// Function ID: 12833
// Name: getSharedFrameDestination
// Dependencies: [5268, 5262, 7999, 11049, 11202, 5553, 5581, 12833, 2]
// Exports: default

// Module 12832 (getSharedFrameDestination)
import GuildRecord from "GuildRecord" /* 5268 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11049 */;
import getFrameSurfaces from "getFrameSurfaces" /* 11202 */;
import findLoadedAppChannelDefault from "findLoadedAppChannel" /* 12833 */;
import GuildStore from "GuildStore" /* 5262 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7999 */;
import size from "module_2" /* 2 */;

const isGuildLurker = GuildRecord.isGuildLurker;
const result = size.fileFinishedImporting("modules/conjure/share/getSharedFrameDestination.tsx");

export default function getSharedFrameDestination(install_scope, id, channelId) {
  let isConjureLiveResult;
  id = id.id;
  let guild_id = null;
  if ("guild" === install_scope.install_scope) {
    guild_id = install_scope.guild_id;
  }
  const publishStatus = ConjurePublishStatusStore.getPublishStatus(install_scope.id);
  let publishState;
  if (publishStatus != null) {
    publishState = publishStatus.publishState;
  }
  if (publishState == null) {
    publishState = null;
  }
  if (null != publishState) {
    const obj = ConjurePublishTypes;
    isConjureLiveResult = obj.isConjureLive(publishState);
  } else {
    const supported_surfaces1 = install_scope.supported_surfaces;
    let num;
    if (supported_surfaces1 != null) {
      num = supported_surfaces1.length;
    }
    if (num == null) {
      num = 0;
    }
    isConjureLiveResult = num > 0;
  }
  if (isConjureLiveResult) {
    if (null != guild_id) {
      if (install_scope.application_id === id) {
        const guild = GuildStore.getGuild(guild_id);
        if (null != guild) {
          if (!isGuildLurker(guild)) {
            const obj2 = getFrameSurfaces;
            const frameSurfaces = obj2.getFrameSurfaces(id);
            const supported_surfaces = install_scope.supported_surfaces;
            let hasItem;
            if (supported_surfaces != null) {
              hasItem = supported_surfaces.includes(tmp7(5553).ConjureSupportedSurface.APP_CHANNEL);
            }
            if (hasItem) {
              if (frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL)) {
                const tmp12 = findLoadedAppChannelDefault(guild_id, id, channelId.channelId);
                channelId = undefined;
                if (tmp12 != null) {
                  channelId = tmp12.channelId;
                }
                if (channelId == null) {
                  channelId = null;
                }
                if (null != channelId) {
                  return { guildId: guild_id, channelId };
                }
              }
            }
            const supported_surfaces2 = install_scope.supported_surfaces;
            let hasItem1;
            if (supported_surfaces2 != null) {
              hasItem1 = supported_surfaces2.includes(tmp7(5553).ConjureSupportedSurface.ACTIVITY);
            }
            let tmp15 = null;
            if (hasItem1) {
              tmp15 = null;
              if (frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN)) {
                tmp15 = { guildId: guild_id, channelId: null };
                const obj4 = { guildId: guild_id, channelId: null };
              }
            }
            return tmp15;
          }
        }
        return null;
      }
    }
  }
  return null;
};
