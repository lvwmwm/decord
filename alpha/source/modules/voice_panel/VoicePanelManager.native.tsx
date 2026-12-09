// Module ID: 20872
// Function ID: 20873
// Name: VoicePanelManager
// Dependencies: [7988, 5053, 5413, 7959, 18706, 11579, 7580, 11648, 2]

// Module 20872 (VoicePanelManager)
import StageChannelUnifiedCallExperiment from "StageChannelUnifiedCallExperiment" /* 11579 */;
import MobileRTCV2Experiment from "MobileRTCV2Experiment" /* 11648 */;
import VoicePanelDockStatusStore from "VoicePanelDockStatusStore" /* 18706 */;
import CallStore from "CallStore" /* 7988 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5413 */;
import VoicePanelStore from "VoicePanelStore" /* 7959 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7580 */;
import size from "module_2" /* 2 */;

const queueSelfJoinMoment = VoicePanelDockStatusStore.queueSelfJoinMoment;
class VoicePanelManager extends AutomaticLifecycleManager {
  constructor() {
    let callActive;
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.actions = {
      VOICE_CHANNEL_SELECT(channelId) {
        channelId = channelId.channelId;
        if (channelId === undefined) {
          channelId = null;
        }
        const obj = MobileRTCV2Experiment;
        const tmp2 = require;
        const tmp3 = dependencyMap;
        if (obj.isMobileRTCV2Enabled("VoicePanelManager")) {
          let channel = null;
          if (null != channelId) {
            channel = ChannelStore.getChannel(channelId);
          }
          null != channelId && callActive.isCallActive(channelId);
          let tmp11 = null;
          const tmp9 = queueSelfJoinMoment;
          if (RTCConnectionStore.getChannelId() !== channelId) {
            let guildId;
            if (channel != null) {
              guildId = channel.getGuildId();
            }
            if (null != guildId) {
              tmp11 = channelId;
            } else {
              tmp11 = null;
            }
          }
          tmp9(tmp11);
        }
        const channelId1 = RTCConnectionStore.getChannelId();
        if (null != channelId1) {
          const state = VoicePanelStore.getState();
          const channel1 = ChannelStore.getChannel(channelId1);
          let isGuildStageVoiceResult;
          if (channel1 != null) {
            isGuildStageVoiceResult = channel1.isGuildStageVoice();
          }
          if (isGuildStageVoiceResult) {
            const tmp2Result = tmp2(tmp3[5]);
            if (!tmp2Result.isStageUnifiedCall(channel1, "VoicePanelManager")) {
              state.closeChannel(channelId1);
            }
          }
          const channels = state.channels;
          if (!channels.has(channelId1)) {
            state.openChannel(channelId1);
          }
        }
      },
      RTC_CONNECTION_STATE() {
        const channelId = RTCConnectionStore.getChannelId();
        if (null != channelId) {
          const state = VoicePanelStore.getState();
          const channel = ChannelStore.getChannel(channelId);
          let isGuildStageVoiceResult;
          if (channel != null) {
            isGuildStageVoiceResult = channel.isGuildStageVoice();
          }
          if (isGuildStageVoiceResult) {
            const obj = StageChannelUnifiedCallExperiment;
            if (!obj.isStageUnifiedCall(channel, "VoicePanelManager")) {
              state.closeChannel(channelId);
            }
          }
          const channels = state.channels;
          if (!channels.has(channelId)) {
            state.openChannel(channelId);
          }
        }
      }
    };
    return applyArgumentsResult;
  }
}
const voicePanelManager = new VoicePanelManager();
const result = size.fileFinishedImporting("modules/voice_panel/VoicePanelManager.native.tsx");

export default voicePanelManager;
