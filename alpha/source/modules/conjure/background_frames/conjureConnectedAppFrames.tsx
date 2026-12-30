// Module ID: 12173
// Function ID: 12174
// Name: conjureConnectedAppFrames
// Dependencies: [2174, 5579, 1196, 12174, 5250, 5262, 5340, 1392, 12175, 5552, 5580, 12176, 12177, 5581, 12184, 12185, 504, 1114, 4499, 5588, 6023, 7969, 12186, 11259, 12187, 12196, 2]
// Exports: openConnectedConjureAppFrame, useConjureConnectedAppOriginLabel, useConnectedConjureAppFrameIds

// Module 12173 (conjureConnectedAppFrames)
import get_initialized from "get initialized" /* 504 */;
import _modDef4499 from "module_4499" /* 4499 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import getChannelIdForEmbeddedSurfaceDefault from "getChannelIdForEmbeddedSurface" /* 5588 */;
import useChannelName from "useChannelName" /* 6023 */;
import showVoiceChannelCallDefault from "showVoiceChannelCall" /* 11259 */;
import conjurePinnedUseModeFrame from "conjurePinnedUseModeFrame" /* 12176 */;
import validateConjureAppFrame from "validateConjureAppFrame" /* 12177 */;
import conjureBackgroundFrameRules from "conjureBackgroundFrameRules" /* 12184 */;
import frameRunsInBackgroundDefault from "frameRunsInBackground" /* 12185 */;
import VoiceChannelAppActionCreators from "VoiceChannelAppActionCreators" /* 12186 */;
import conjureBackgroundFramePlatformDefault from "conjureBackgroundFramePlatform" /* 12187 */;
import conjureBackgroundFrames from "conjureBackgroundFrames" /* 12196 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import FramesStore from "FramesStore" /* 5579 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;
import VoiceChannelAppStore from "VoiceChannelAppStore" /* 12174 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildStore from "GuildStore" /* 5262 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 12175 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function isConjureConnectedAppFrame(applicationId) {
  const obj = validateConjureAppFrame;
  let isConjureApplicationResult = obj.isConjureApplication(applicationId.applicationId) && applicationId.surface.type !== tmp(5581).EmbeddedSurfaceType.OVERLAY && applicationId.surface.type !== tmp(5581).EmbeddedSurfaceType.DEMO && applicationId.surface.type !== tmp(5581).EmbeddedSurfaceType.INTERACTION_MODAL;
  if (isConjureApplicationResult) {
    const tmpResult = conjurePinnedUseModeFrame;
    let tmp5 = null != tmpResult.getConjurePinnedUseModeProjectId(applicationId) && ConjureBuilderPreviewStore.getBuilderPreviewApplicationId() !== applicationId.applicationId;
    if (!tmp5) {
      const tmpResult2 = conjureBackgroundFrameRules;
      tmp5 = !tmpResult2.isBuilderPreviewFrame(applicationId);
    }
    isConjureApplicationResult = tmp5;
  }
  if (isConjureApplicationResult) {
    isConjureApplicationResult = frameRunsInBackgroundDefault(applicationId, UnsyncedUserSettingsStore);
  }
  return isConjureApplicationResult;
}
function getConnectedConjureAppFrameIds() {
  const allFrames = FramesStore.getAllFrames();
  const found = allFrames.filter(isConjureConnectedAppFrame);
  return found.map((id) => id.id);
}
const FrameIntent = FramesConstants.FrameIntent;
let items = [FramesStore, UnsyncedUserSettingsStore, ApplicationStore, ConjureProjectStore, ConjureBuilderPreviewStore];
let result = size.fileFinishedImporting("modules/conjure/background_frames/conjureConnectedAppFrames.tsx");

export const CONNECTED_CONJURE_APP_STORES = items;
export { isConjureConnectedAppFrame };
export { getConnectedConjureAppFrameIds };
export function useConnectedConjureAppFrameIds() {
  const obj = conjurePinnedUseModeFrame;
  const conjurePinnedUseModeVersion = obj.useConjurePinnedUseModeVersion();
  items = [conjurePinnedUseModeVersion];
  const obj2 = get_initialized;
  return obj2.useStateFromStoresArray(items, getConnectedConjureAppFrameIds, items);
}
export function useConjureConnectedAppOriginLabel(stateFromStores) {
  _require = stateFromStores;
  let obj = require("conjurePinnedUseModeFrame");
  const conjurePinnedUseModeVersion = obj.useConjurePinnedUseModeVersion();
  items = [ChannelStore, GuildStore, UserStore, RelationshipStore];
  const items1 = [stateFromStores, conjurePinnedUseModeVersion];
  const obj2 = require("get initialized");
  return obj2.useStateFromStores(items, () => {
    if (null == stateFromStores) {
      return null;
    } else {
      const obj = conjurePinnedUseModeFrame;
      if (null != obj.getConjurePinnedUseModeProjectId(stateFromStores)) {
        const intl = tmp8(1114).intl;
        return intl.string(_modDef4499.UPLaGM);
      } else {
        const channel = ChannelStore.getChannel(getChannelIdForEmbeddedSurfaceDefault(tmp.surface));
        const tmp11 = importDefault;
        if (null == channel) {
          return null;
        } else {
          const tmp8Result = useChannelName;
          const channelName = tmp8Result.computeChannelName(channel, UserStore, RelationshipStore, true);
          if (0 === channelName.length) {
            return null;
          } else {
            const guild = GuildStore.getGuild(tmp11(7969)(tmp.surface));
            let name;
            if (guild != null) {
              name = guild.name;
            }
            let combined = channelName;
            if (null != name) {
              combined = channelName;
              if (name.length > 0) {
                const _HermesInternal = HermesInternal;
                combined = "" + name + " \u00B7 " + channelName;
              }
            }
            return combined;
          }
        }
      }
    }
  }, items1);
}
export function openConnectedConjureAppFrame(stateFromStores) {
  let flag;
  const mainFrame = FramesStore.getMainFrame();
  let id;
  if (mainFrame != null) {
    id = mainFrame.id;
  }
  if (id === stateFromStores.id) {
    const obj = conjureBackgroundFramePlatformDefault;
    const tmp4 = importDefault;
    if (obj.isActivityPopoutOpen()) {
      const tmp4Result = tmp4(12187);
      return tmp4Result.focusMainSlotFrame(stateFromStores.id);
    }
  }
  if (stateFromStores.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL) {
    const channelId = stateFromStores.surface.channelId;
    if (!VoiceChannelAppStore.isAppVisible(channelId, true)) {
      const tmp6Result = VoiceChannelAppActionCreators;
      const result = tmp6Result.toggleVoiceChannelAppSurface(channelId);
    }
    showVoiceChannelCallDefault(channelId);
    flag = true;
  } else {
    const tmp6Result2 = conjureBackgroundFrames;
    flag = tmp6Result2.returnToConjureFrameSurface(stateFromStores);
  }
  let flag3 = flag;
  if (id === stateFromStores.id) {
    if (stateFromStores.intent === FrameIntent.MAIN) {
      const obj4 = conjureBackgroundFramePlatformDefault;
      obj4.focusMainSlotFrame(stateFromStores.id);
      flag3 = true;
    } else {
      flag3 = flag;
    }
  }
  return flag3;
}
