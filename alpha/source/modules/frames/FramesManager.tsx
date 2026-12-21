// Module ID: 16835
// Function ID: 16836
// Name: FramesManager
// Dependencies: [5154, 5480, 1071, 7687, 16722, 16740, 7923, 5482, 16836, 14158, 1259, 2]

// Module 16835 (FramesManager)
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import ChannelRecord from "ChannelRecord" /* 5154 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5482 */;
import leaveFrame from "leaveFrame" /* 7923 */;
import closeFramePopoutDefault from "closeFramePopout" /* 14158 */;
import isShareSurfaceDefault from "isShareSurface" /* 16722 */;
import isPostMessageDisconnectDefault from "isPostMessageDisconnect" /* 16836 */;
import FramesStore from "FramesStore" /* 5480 */;
import Constants from "Constants" /* 1071 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7687 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
const isPrivate = ChannelRecord.isPrivate;
({ AnalyticEvents: hasOwnProperty, RPCCloseCodes: metroRequire } = Constants);
class FramesManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.actions = {
      RPC_APP_DISCONNECTED(arg0) {
        require.handleRPCDisconnect(arg0);
      },
      FRAME_LAUNCH(arg0) {
        let analyticsContext;
        let applicationId;
        let surface;
        ({ applicationId, analyticsContext, surface } = arg0);
        const tmp = dependencyMap;
        if (!isShareSurfaceDefault(surface)) {
          const obj = require("ActivitySessionAnalytics");
          const result = obj.trackFrameSessionStart(applicationId, analyticsContext);
        }
      },
      FRAME_LAUNCH_FAIL(arg0) {
        let analyticsContext;
        let applicationId;
        let error;
        let surface;
        ({ applicationId, error, analyticsContext, surface } = arg0);
        const tmp = dependencyMap;
        if (!isShareSurfaceDefault(surface)) {
          const obj = require("ActivitySessionAnalytics");
          const result = obj.trackFrameSessionStartFailed(applicationId, error, analyticsContext);
        }
      },
      FRAME_STOP(arg0) {
        let applicationId;
        let surface;
        ({ applicationId, surface } = arg0);
        const tmp = dependencyMap;
        if (!isShareSurfaceDefault(surface)) {
          const obj = require("ActivitySessionAnalytics");
          obj.trackFrameSessionEnd(applicationId);
        }
      },
      VOICE_CHANNEL_SELECT(arg0) {
        const result = require.handleVoiceChannelSelect(arg0);
      },
      CHANNEL_DELETE(channel) {
        const framesForChannel = FramesStore.getFramesForChannel(channel.channel.id);
        for (const item10010 of framesForChannel) {
          let obj = leaveFrame;
          let leaveFrameResult = obj.leaveFrame(item10010.id);
          continue;
        }
      },
      GUILD_DELETE(guild) {
        guild = guild.guild;
        if (!("unavailable" in guild)) {
          const allFrames = FramesStore.getAllFrames();
          for (const item10014 of allFrames) {
            let tmp5 = item10014;
            let tmp6 = require;
            let tmp7 = dependencyMap;
            let tmp8 = item10014.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN;
            if (tmp8) {
              tmp8 = tmp5.surface.type !== tmp6(tmp7[7]).EmbeddedSurfaceType.OVERLAY;
            }
            if (tmp8) {
              tmp8 = tmp5.surface.guildId === guild.id;
            }
            if (tmp8) {
              let tmp6Result = tmp6(tmp7[6]);
              let leaveFrameResult = tmp6Result.leaveFrame(tmp5.id);
            }
            continue;
          }
        }
      },
      CHANNEL_UPDATES(channels) {
        channels = channels.channels;
        for (const item10008 of channels) {
          let tmp = item10008;
          if (!isPrivate(item10008.type)) {
            let framesForChannel = FramesStore.getFramesForChannel(tmp.id);
            for (const item10022 of framesForChannel) {
              let tmp8 = item10022;
              let tmp9 = require;
              let tmp10 = dependencyMap;
              let tmp11 = item10022.surface.type !== EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN;
              if (tmp11) {
                tmp11 = tmp8.applicationId !== tmp.application_id;
              }
              if (tmp11) {
                let tmp9Result = tmp9(tmp10[6]);
                let leaveFrameResult = tmp9Result.leaveFrame(tmp8.id);
              }
              continue;
            }
          }
          continue;
        }
      }
    };
    applyArgumentsResult.handleVoiceChannelSelect = function handleVoiceChannelSelect(currentVoiceChannelId) {
      currentVoiceChannelId = currentVoiceChannelId.currentVoiceChannelId;
      if (null != currentVoiceChannelId) {
        if (currentVoiceChannelId !== currentVoiceChannelId.channelId) {
          const getFramesForSurface = FramesStore.getFramesForSurface;
          const obj2 = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL, channelId: currentVoiceChannelId };
          const framesForSurface = getFramesForSurface(obj2);
          for (const item10005 of framesForSurface) {
            let obj = leaveFrame;
            let leaveFrameResult = obj.leaveFrame(item10005.id);
            continue;
          }
        }
      }
    };
    applyArgumentsResult.handleRPCDisconnect = function handleRPCDisconnect(reason) {
      reason = reason.reason;
      if (null != reason) {
        if (isPostMessageDisconnectDefault(reason)) {
          const frameByEmbeddedContext = FramesStore.getFrameByEmbeddedContext(reason.context, reason.source.iframeId);
          if (null != frameByEmbeddedContext) {
            closeFramePopoutDefault(frameByEmbeddedContext.id);
            const obj3 = leaveFrame;
            obj3.leaveFrame(frameByEmbeddedContext.id);
            if (reason.code !== metroRequire.CLOSE_NORMAL) {
              const obj = { rpc_close_code: null, rpc_message: null, application_id: frameByEmbeddedContext.applicationId };
              ({ code: obj2.rpc_close_code, message: obj2.rpc_message } = reason);
              const tmp7Result = AnalyticsUtilsDefault;
              tmp7Result.track(hasOwnProperty.ACTIVITY_CLOSED_RPC_ERROR, obj);
              const result = require.showRPCDisconnectErrorUI(reason);
            }
          }
        }
      }
    };
    return applyArgumentsResult;
  }
}
FramesManager.displayName = "FramesManager";
let result = size.fileFinishedImporting("modules/frames/FramesManager.tsx");

export default FramesManager;
